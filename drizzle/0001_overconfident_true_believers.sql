CREATE TABLE `analytics_event` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`visitor_id` text NOT NULL,
	`session_id` text NOT NULL,
	`user_id` text,
	`kind` text NOT NULL,
	`path` text NOT NULL,
	`target` text,
	`source` text,
	`device` text,
	`browser` text,
	`os` text,
	`country` text,
	`load_ms` integer,
	`time_on_page_ms` integer,
	`created_at` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
	FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE set null
);
--> statement-breakpoint
CREATE INDEX `analytics_event_created_idx` ON `analytics_event` (`created_at`);--> statement-breakpoint
CREATE INDEX `analytics_event_session_idx` ON `analytics_event` (`session_id`);--> statement-breakpoint
CREATE INDEX `analytics_event_user_idx` ON `analytics_event` (`user_id`);--> statement-breakpoint
CREATE TABLE `user_devices` (
	`id` text PRIMARY KEY NOT NULL,
	`user_id` text NOT NULL,
	`device_hash` text NOT NULL,
	`user_agent` text,
	`trusted_until` text,
	`created_at` text DEFAULT (current_timestamp) NOT NULL,
	`last_seen_at` text DEFAULT (current_timestamp) NOT NULL,
	FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE cascade
);
--> statement-breakpoint
CREATE UNIQUE INDEX `user_devices_user_device_idx` ON `user_devices` (`user_id`,`device_hash`);--> statement-breakpoint
ALTER TABLE `credentials` ADD `kind` text DEFAULT 'passkey' NOT NULL;--> statement-breakpoint
ALTER TABLE `users` ADD `sms_2fa_enabled` integer DEFAULT false;--> statement-breakpoint
ALTER TABLE `verification_codes` ADD `attempts` integer DEFAULT 0 NOT NULL;--> statement-breakpoint
ALTER TABLE `sessions` ADD `auth_method` text;--> statement-breakpoint
ALTER TABLE `sessions` ADD `reauth_at` text;