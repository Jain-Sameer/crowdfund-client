import { Link } from "react-router-dom";
import {
  deadlineLabel,
  formatEth,
  formatPercent,
  shortAddress,
  targetInEth,
} from "../utils";
import CampaignImage from "./CampaignImage";
import PledgeBar from "./PledgeBar";

const FundCard = ({ campaign, to }) => {
  const target = targetInEth(campaign.target);

  return (
    <Link
      to={to}
      state={campaign}
      className="focus-ring flex flex-col overflow-hidden rounded-2xl border bg-card transition-colors duration-150 hover:border-input"
    >
      <CampaignImage src={campaign.image} className="aspect-[16/9] w-full" />
      <div className="flex flex-1 flex-col p-5">
        <p className="text-sm text-muted-foreground">{campaign.category}</p>
        <h2 className="mt-1 line-clamp-2 text-base font-medium">{campaign.title}</h2>
        <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">
          {campaign.description}
        </p>

        <div className="mt-auto pt-5">
          <PledgeBar
            donators={campaign.donators}
            donations={campaign.donations}
            target={target}
          />
          <div className="mt-3 flex justify-between gap-4 text-sm tabular-nums">
            <span>
              {formatEth(campaign.amountCollected)} of {formatEth(target)} ETH
            </span>
            <span className="text-muted-foreground">
              {formatPercent(campaign.amountCollected, target)}
            </span>
          </div>
          <div className="mt-1 flex justify-between gap-4 text-sm text-muted-foreground">
            <span>By {shortAddress(campaign.owner)}</span>
            <span>{deadlineLabel(campaign.deadline)}</span>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default FundCard;
