const DAY = 1000 * 3600 * 24;

export const daysLeft = (deadline) =>
  Math.ceil((new Date(deadline).getTime() - Date.now()) / DAY);

export const formatDate = (date) =>
  new Date(date).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

export const deadlineLabel = (deadline) => {
  const days = daysLeft(deadline);
  if (days <= 0) return `Ended ${formatDate(deadline)}`;
  return days === 1 ? "1 day left" : `${days} days left`;
};

// Targets are scaled to wei twice when a campaign is created, so the value read
// back through formatEther still has to be divided by 1e18 to be in ETH.
export const targetInEth = (target) => Number(target) / 1e18;

export const formatEth = (value) =>
  Number(value).toLocaleString("en-US", { maximumSignificantDigits: 4 });

export const formatPercent = (raised, target) => {
  if (!target) return "0%";
  const percent = (raised * 100) / target;
  if (percent > 0 && percent < 1) return "<1%";
  return `${Math.round(percent).toLocaleString("en-US")}%`;
};

export const shortAddress = (address = "") =>
  address.length > 12 ? `${address.slice(0, 6)}…${address.slice(-4)}` : address;

const LEAVES = 6;

// One color per donor, in order of first pledge, shared by the bar and the lists.
export const donorColors = (donators) => {
  const colors = new Map();
  donators.forEach((donator) => {
    const key = donator.toLowerCase();
    if (!colors.has(key)) {
      colors.set(key, `var(--leaf-${(colors.size % LEAVES) + 1})`);
    }
  });
  return colors;
};

export const checkIfImage = (url, callback) => {
  const img = new Image();
  img.src = url;

  if (img.complete) callback(true);

  img.onload = () => callback(true);
  img.onerror = () => callback(false);
};
