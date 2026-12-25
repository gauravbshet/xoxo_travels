-- TCS collected on overseas tour packages (section 206C(1G)), and the lead traveller's PAN.
ALTER TABLE "Booking" ADD COLUMN "tcs" INTEGER NOT NULL DEFAULT 0,
ADD COLUMN "pan" VARCHAR(10);
