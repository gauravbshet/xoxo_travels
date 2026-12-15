-- Partner matching filters trips by destinationId when the trip names a catalogue destination.
CREATE INDEX IF NOT EXISTS "PartnerTrip_destinationId_startDate_idx" ON "PartnerTrip"("destinationId", "startDate");
