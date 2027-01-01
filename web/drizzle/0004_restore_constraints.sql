ALTER TABLE "bookings" DROP CONSTRAINT "bookings_slot_id_student_unique";--> statement-breakpoint
ALTER TABLE "feedback" ALTER COLUMN "created_at" SET DATA TYPE timestamp;--> statement-breakpoint
ALTER TABLE "feedback" ALTER COLUMN "created_at" SET DEFAULT now();--> statement-breakpoint
ALTER TABLE "bookings" ADD CONSTRAINT "one_booking_per_student" UNIQUE("slot_id","student");--> statement-breakpoint
ALTER TABLE "slots" ADD CONSTRAINT "capacity_positive" CHECK ("slots"."capacity" > 0);