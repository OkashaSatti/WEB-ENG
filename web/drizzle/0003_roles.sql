ALTER TABLE "bookings" DROP CONSTRAINT "one_booking_per_student";--> statement-breakpoint
ALTER TABLE "slots" DROP CONSTRAINT "capacity_positive";--> statement-breakpoint
ALTER TABLE "feedback" ALTER COLUMN "created_at" SET DATA TYPE timestamp with time zone;--> statement-breakpoint
ALTER TABLE "feedback" ALTER COLUMN "created_at" SET DEFAULT now();--> statement-breakpoint
ALTER TABLE "bookings" ADD CONSTRAINT "bookings_slot_id_student_unique" UNIQUE("slot_id","student");