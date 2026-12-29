import { useState } from "react";
import { cn } from "@/lib/utils";

// Campaign images are URLs typed in by creators, so some will not load.
const CampaignImage = ({ src, className }) => {
  const [failed, setFailed] = useState(false);

  if (failed || !src) return <div className={cn("bg-muted", className)} />;

  return (
    <img
      src={src}
      alt=""
      onError={() => setFailed(true)}
      className={cn("bg-muted object-cover", className)}
    />
  );
};

export default CampaignImage;
