import { useStateContext } from "../context";
import FundCard from "./FundCard";

const DisplayCampaigns = ({ title, isLoading, campaigns, emptyText }) => {
  const { contract } = useStateContext();

  return (
    <div>
      <h1 className="flex items-baseline gap-3 text-2xl font-medium">
        {title}
        {contract && !isLoading && (
          <span className="text-base font-normal tabular-nums text-subtle">
            {campaigns.length}
          </span>
        )}
      </h1>

      {isLoading ? (
        <div
          role="status"
          aria-label="Loading campaigns"
          className="mt-6 grid gap-5 sm:grid-cols-2 xl:grid-cols-3"
        >
          {[0, 1, 2].map((i) => (
            <div key={i} className="h-96 rounded-2xl border bg-muted" />
          ))}
        </div>
      ) : campaigns.length === 0 ? (
        <p className="mt-6 rounded-2xl border bg-card p-6 text-base text-muted-foreground">
          {contract ? emptyText : "Connect your wallet to load campaigns"}
        </p>
      ) : (
        <div className="mt-6 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {campaigns.map((campaign) => (
            <FundCard
              key={campaign.pId}
              campaign={campaign}
              to={`/campaign-details/${encodeURIComponent(campaign.title)}`}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default DisplayCampaigns;
