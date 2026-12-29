import { cn } from "@/lib/utils";
import { donorColors, formatEth, formatPercent } from "../utils";

const MAX_SEGMENTS = 40;

// Every segment is one donation, sized by its amount and colored by its donor.
// The full width is the target, or the total once a campaign passes its target.
const PledgeBar = ({ donators = [], donations = [], target, className }) => {
  const colors = donorColors(donators);
  const pledges = donations.map((amount, i) => ({
    amount: Number(amount),
    color: colors.get(donators[i]?.toLowerCase()),
  }));
  const total = pledges.reduce((sum, pledge) => sum + pledge.amount, 0);
  const scale = Math.max(target, total) || 1;

  const sorted = [...pledges].sort((a, b) => b.amount - a.amount);
  const shown = sorted.slice(0, MAX_SEGMENTS);
  const rest = sorted
    .slice(MAX_SEGMENTS)
    .reduce((sum, pledge) => sum + pledge.amount, 0);
  if (rest > 0) shown.push({ amount: rest, color: "hsl(var(--subtle))" });

  return (
    <div
      role="img"
      aria-label={`${pledges.length} donations, ${formatEth(total)} of ${formatEth(target)} ETH, ${formatPercent(total, target)}`}
      className={cn(
        "flex h-2 w-full gap-px overflow-hidden rounded bg-muted",
        className
      )}
    >
      {shown.map((pledge, i) => (
        <span
          key={i}
          className="h-full min-w-[2px]"
          style={{
            width: `${(pledge.amount / scale) * 100}%`,
            backgroundColor: pledge.color,
          }}
        />
      ))}
    </div>
  );
};

export default PledgeBar;
