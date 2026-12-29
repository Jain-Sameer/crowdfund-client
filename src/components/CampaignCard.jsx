import { deadlineLabel, formatEth, targetInEth } from "../utils";
import CampaignImage from "./CampaignImage";
import PledgeBar from "./PledgeBar";

const CampaignCard = ({ campaign }) => {
  const target = targetInEth(campaign.target);
  const count = campaign.donations.length;

  return (
    <article className="flex flex-col">
      <CampaignImage src={campaign.image} className="aspect-[3/2] w-full rounded-xl" />
      <h3 className="mt-4 line-clamp-2 text-lg font-medium leading-6">{campaign.title}</h3>
      <div className="mt-auto pt-4">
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
            {count === 1 ? "1 donation" : `${count} donations`}
          </span>
        </div>
        <p className="mt-1 text-sm text-subtle">{deadlineLabel(campaign.deadline)}</p>
      </div>
    </article>
  );
};

const CampaignList = ({ campaigns, status }) => {
  if (status === "error") {
    return (
      <p className="text-base text-muted-foreground">
        Campaigns could not be loaded from the blockchain. Reload the page to try again.
      </p>
    );
  }

  return (
    <div className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
      {status === "loading"
        ? [0, 1, 2].map((i) => <div key={i} className="h-80 rounded-xl bg-muted" />)
        : campaigns.map((campaign) => (
            <CampaignCard key={campaign.pId} campaign={campaign} />
          ))}
    </div>
  );
};

export default CampaignList;
