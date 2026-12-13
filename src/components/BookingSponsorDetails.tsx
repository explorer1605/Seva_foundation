import React from "react";

interface BookingSponsorDetailsProps {
  sponsorName: string;
  place: string | null;
  occasion: string | null;
}

/**
 * Displays sponsor name, optional place, and optional occasion in booked calendar modals.
 */
export function BookingSponsorDetails({
  sponsorName,
  place,
  occasion,
}: BookingSponsorDetailsProps) {
  return (
    <div>
      <p className="font-semibold text-[17px] text-primary-brown">
        Seva by: {sponsorName}
      </p>
      {place && (
        <p className="text-[14px] text-body-brown/80 font-medium flex items-center gap-1 mt-1">
          <span>📍 {place}</span>
        </p>
      )}
      {occasion && (
        <p className="text-[14px] text-body-brown/80 font-medium flex items-center gap-1 mt-1">
          <span>🗓️ {occasion}</span>
        </p>
      )}
    </div>
  );
}
