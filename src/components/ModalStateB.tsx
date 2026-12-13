import React from "react";
import { buildEmbedUrl } from "../lib/youtubeUtils";
import { BookingSponsorDetails } from "./BookingSponsorDetails";

interface ModalStateBProps {
  sponsorName: string;
  youtubeUrl: string;
  formattedDate: string;
  place: string | null;
  occasion: string | null;
}

export function ModalStateB({ sponsorName, youtubeUrl, formattedDate, place, occasion }: ModalStateBProps) {
  const embedUrl = buildEmbedUrl(youtubeUrl) || "";

  return (
    <div className="space-y-4 font-sans">
      <BookingSponsorDetails sponsorName={sponsorName} place={place} occasion={occasion} />
      
      {/* Responsive YouTube Embed */}
      {embedUrl ? (
        <div className="relative pb-[56.25%] h-0 overflow-hidden rounded-[10px] bg-neutral-900 border border-divider-beige">
          <iframe
            src={embedUrl}
            className="absolute top-0 left-0 w-full h-full border-0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            title={`Seva recording for ${formattedDate}`}
          />
        </div>
      ) : (
        <p className="text-sm text-body-brown italic">
          Recording URL is invalid or unavailable.
        </p>
      )}
    </div>
  );
}
