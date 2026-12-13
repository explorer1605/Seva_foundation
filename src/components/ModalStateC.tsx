import React from "react";
import { BookingSponsorDetails } from "./BookingSponsorDetails";

interface ModalStateCProps {
  sponsorName: string;
  type: "booked_today" | "booked_future" | "booked_past_no_video";
  place: string | null;
  occasion: string | null;
}

export function ModalStateC({ sponsorName, type, place, occasion }: ModalStateCProps) {
  let statusText = "";
  if (type === "booked_today") {
    statusText = "✨ Seva is booked and in progress today. The recording will be uploaded tomorrow!";
  } else if (type === "booked_future") {
    statusText = "✨ Seva is booked and yet to be completed.";
  } else {
    // booked_past_no_video
    statusText = "✨ Seva was completed. The video will be uploaded soon.";
  }

  return (
    <div className="space-y-4 font-sans">
      <BookingSponsorDetails sponsorName={sponsorName} place={place} occasion={occasion} />
      <p className="font-normal text-[14px] text-body-brown leading-[1.6]">
        {statusText}
      </p>
    </div>
  );
}
