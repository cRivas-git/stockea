CREATE TYPE "role" AS ENUM('admin', 'worker');--> statement-breakpoint
CREATE TABLE "users" (
	"id" uuid PRIMARY KEY DEFAULT uuidv7(),
	"name" varchar(150) NOT NULL,
	"lastname" varchar(150) NOT NULL,
	"username" varchar(30) NOT NULL UNIQUE,
	"password_hash" varchar(255) NOT NULL,
	"role" "role" DEFAULT 'worker'::"role" NOT NULL,
	"created_at" timestamp DEFAULT now(),
	"updated_at" timestamp DEFAULT now(),
	"deleted_at" timestamp
);
