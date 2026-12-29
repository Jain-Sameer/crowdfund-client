import {
  deadlineLabel,
  donorColors,
  formatEth,
  formatPercent,
  shortAddress,
  targetInEth,
} from "../utils";
import PledgeBar from "./PledgeBar";

const ROWS = 5;

// The hero visual: the campaign with the most donations, read live from the contract.
const PledgeSheet = ({ campaign }) => {
  // Hold the space while loading, and if the contract cannot be read.
  if (!campaign) {
    return <div className="h-[496px] rounded-2xl border bg-card shadow-sheet" />;
  }

  const target = targetInEth(campaign.target);
  const colors = donorColors(campaign.donators);
  const largest = campaign.donations
    .map((amount, i) => ({ amount, donator: campaign.donators[i] }))
    .sort((a, b) => b.amount - a.amount)
    .slice(0, ROWS);

  return (
    <figure className="overflow-hidden rounded-2xl border bg-card shadow-sheet duration-500 motion-safe:animate-in motion-safe:fade-in">
      <div className="p-5 sm:p-8">
        <div className="flex items-baseline justify-between gap-4">
          <h2 className="text-lg font-medium">{campaign.title}</h2>
          <p className="shrink-0 text-sm text-subtle">{deadlineLabel(campaign.deadline)}</p>
        </div>

        <p className="mt-8 flex items-baseline gap-3 tabular-nums">
          <span className="text-5xl font-medium leading-none">
            {formatEth(campaign.amountCollected)}
          </span>
          <span className="text-sm text-muted-foreground">
            of {formatEth(target)} ETH, {formatPercent(campaign.amountCollected, target)}
          </span>
        </p>
        <PledgeBar
          donators={campaign.donators}
          donations={campaign.donations}
          target={target}
          className="mt-6 h-20 rounded-lg"
        />

        <ul className="mt-6 divide-y">
          {largest.map(({ amount, donator }, i) => (
            <li key={i} className="flex h-10 items-center gap-2.5 text-sm tabular-nums">
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: colors.get(donator.toLowerCase()) }}
              />
              <span className="text-muted-foreground">{shortAddress(donator)}</span>
              <span className="ml-auto">{formatEth(amount)} ETH</span>
            </li>
          ))}
        </ul>
        <figcaption className="mt-3 text-sm text-subtle">
          Largest of {campaign.donations.length} donations, read live from the contract
        </figcaption>
      </div>
    </figure>
  );
};

export default PledgeSheet;
