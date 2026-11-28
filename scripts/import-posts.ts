// scripts/import-posts.ts
//
// Publishes the Markdown files in content/blog/ as posts: each body goes to
// R2 and its row to D1, with the post's date taken from its `date:` front
// matter line. Re-running it updates posts in place, keeping their dates.
//
//   npm run import-posts -- --email you@domain.com --local
//   npm run import-posts -- --email you@domain.com --remote
//
// The posts belong to the user with that email, who must already exist.

import { spawnSync } from "node:child_process";
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";

import { parsePost, toMdx } from "../worker/services/blog.service";

const args = process.argv.slice(2);
const flag = (name: string) => args[args.indexOf(name) + 1];
const email = args.includes("--email") ? flag("--email") : undefined;
const mode = args.includes("--remote") ? "--remote" : args.includes("--local") ? "--local" : "";
const dir = args.includes("--dir") ? flag("--dir") : "content/blog";
// Binding names resolve against wrangler.jsonc; the bucket needs its real name.
const db = process.env.D1_DATABASE_NAME || "DB";
const bucket = process.env.R2_BUCKET_NAME || "blog-r2";

if (!email || !mode) {
  console.error("Usage: npm run import-posts -- --email you@domain.com (--local | --remote)");
  process.exit(1);
}

const sqlText = (v: string) => `'${v.replace(/'/g, "''")}'`;

const wrangler = (cmd: string[], input?: string) => {
  const r = spawnSync("npx", ["wrangler", ...cmd], { encoding: "utf-8", input });
  if (r.status !== 0) {
    console.error(r.stdout, r.stderr);
    process.exit(r.status ?? 1);
  }
  return r.stdout;
};

const found = wrangler([
  "d1",
  "execute",
  db,
  mode,
  "--json",
  "--command",
  `SELECT id FROM users WHERE email = ${sqlText(email.toLowerCase())}`,
]);
if (!JSON.parse(found)[0]?.results?.length) {
  console.error(`No user with the email ${email}. Create the account first.`);
  process.exit(1);
}

const files = readdirSync(dir)
  .filter((f) => f.endsWith(".mdx"))
  .sort();
const rows: string[] = [];

for (const filename of files) {
  const source = readFileSync(join(dir, filename), "utf-8");
  const date = source.match(/^date:\s*"?([^"\n]+)"?\s*$/m)?.[1];
  const createdAt = date ? new Date(date).toISOString() : new Date().toISOString();
  const post = parsePost(source);

  // The editor rewrites front matter without `date`, so store it the same way.
  wrangler(
    [
      "r2",
      "object",
      "put",
      `${bucket}/${filename}`,
      mode,
      "--pipe",
      "--content-type",
      "text/markdown; charset=utf-8",
    ],
    toMdx(post),
  );

  rows.push(
    `INSERT INTO blog_metadata (filename, title, read_time, subject, user_id, created_at, updated_at)
     SELECT ${sqlText(filename)}, ${sqlText(post.title)}, ${post.readTime}, ${sqlText(post.subject)},
            id, ${sqlText(createdAt)}, ${sqlText(createdAt)}
     FROM users WHERE email = ${sqlText(email.toLowerCase())}
     ON CONFLICT (filename) DO UPDATE SET title = excluded.title, read_time = excluded.read_time,
       subject = excluded.subject, created_at = excluded.created_at;`,
  );
  console.log(`${createdAt.slice(0, 10)}  ${filename}`);
}

wrangler(["d1", "execute", db, mode, "--yes", "--command", rows.join("\n")]);
console.log(`Imported ${files.length} posts.`);
