import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";

import { useStateContext } from "../context";
import { CountBox, CustomButton, Loader } from "../components";
import { Button } from "../components/ui/button";
import CampaignImage from "../components/CampaignImage";
import PledgeBar from "../components/PledgeBar";
import {
  daysLeft,
  donorColors,
  formatDate,
  formatEth,
  formatPercent,
  shortAddress,
  targetInEth,
} from "../utils";
import { useToast } from "@/hooks/use-toast";

const getIndianDateTime = () =>
  new Date().toLocaleString("en-IN", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
    timeZone: "Asia/Kolkata",
  });

const sum = (amounts) => amounts.reduce((total, amount) => total + Number(amount), 0);

const Section = ({ title, children }) => (
  <section>
    <h2 className="text-lg font-medium">{title}</h2>
    <div className="mt-3 text-base text-muted-foreground">{children}</div>
  </section>
);

const Campaign = ({ campaign }) => {
  const { donate, getDonations, contract, address, connect } = useStateContext();
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const [amount, setAmount] = useState("");
  // Start from the list data, then replace it with a fresh read of the contract.
  const [pledges, setPledges] = useState(() =>
    (campaign.donations ?? []).map((donation, i) => ({
      donator: campaign.donators[i],
      donation,
    }))
  );

  useEffect(() => {
    connect();
  }, []);

  useEffect(() => {
    if (!contract || isLoading) return;
    getDonations(campaign.pId).then((data) => {
      if (data.length > 0) setPledges(data);
    });
  }, [contract, address, isLoading]);

  const handleDonate = async () => {
    if (!(amount > 0)) {
      toast({
        title: "Enter an amount above 0",
        description: "Donations are made in ETH, for example 0.1",
      });
      return;
    }
    setIsLoading(true);
    try {
      const response = await donate(campaign.pId, amount);
      if (response?.status == 1) {
        toast({
          title: "बधाई, your donation went through",
          description: getIndianDateTime(),
        });
      } else {
        toast({
          variant: "destructive",
          title: "Donation not sent",
          description: "Check your wallet balance and try again",
        });
      }
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  const target = targetInEth(campaign.target);
  const raised = pledges.length
    ? sum(pledges.map(({ donation }) => donation))
    : Number(campaign.amountCollected);
  const remaining = daysLeft(campaign.deadline);
  const colors = donorColors(pledges.map(({ donator }) => donator));

  const donors = [...colors.keys()]
    .map((key) => {
      const own = pledges.filter(({ donator }) => donator.toLowerCase() === key);
      return {
        key,
        donator: own[0].donator,
        donations: own.map(({ donation }) => donation),
      };
    })
    .sort((a, b) => sum(b.donations) - sum(a.donations));
  const ownDonations = donors.find(
    ({ key }) => key === address?.toLowerCase()
  )?.donations;

  return (
    <div className="mx-auto max-w-6xl">
      {isLoading && <Loader />}

      <p className="text-sm text-muted-foreground">{campaign.category}</p>
      <h1 className="mt-1 max-w-3xl text-3xl font-medium leading-tight">{campaign.title}</h1>

      <div className="mt-6 grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_360px] lg:gap-10">
        <div className="contents lg:block">
          <CampaignImage
            src={campaign.image}
            className="aspect-[16/9] w-full rounded-2xl"
          />

          <div className="order-last flex flex-col gap-10 lg:mt-10">
            <Section title="Creator">
              <p className="break-all tabular-nums">{campaign.owner}</p>
            </Section>

            <Section title="Story">
              <p className="max-w-prose whitespace-pre-line leading-7">
                {campaign.description}
              </p>
            </Section>

            <Section title="Your donations to this campaign">
              {ownDonations ? (
                <ul className="flex flex-col gap-1 tabular-nums text-foreground">
                  {ownDonations.map((donation, i) => (
                    <li key={i}>{formatEth(donation)} ETH</li>
                  ))}
                </ul>
              ) : (
                <p>You have not donated to this campaign yet</p>
              )}
            </Section>

            <Section title="Donors">
              {donors.length > 0 ? (
                <ul className="divide-y border-y">
                  {donors.map(({ key, donator, donations }) => (
                    <li
                      key={key}
                      className="flex min-h-11 items-center gap-2.5 py-2 text-sm tabular-nums"
                    >
                      <span
                        className="h-2 w-2 shrink-0 rounded-full"
                        style={{ backgroundColor: colors.get(key) }}
                      />
                      <span title={donator}>{shortAddress(donator)}</span>
                      <span className="ml-auto text-right">
                        <span className="text-foreground">
                          {formatEth(sum(donations))} ETH
                        </span>
                        {donations.length > 1 && (
                          <span className="block text-subtle">
                            {donations.map(formatEth).join(" + ")}
                          </span>
                        )}
                      </span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p>No donations yet</p>
              )}
            </Section>
          </div>
        </div>

        <aside className="rounded-2xl border bg-card p-6 lg:sticky lg:top-24">
          <p className="flex items-baseline gap-2 tabular-nums">
            <span className="text-3xl font-medium leading-none">{formatEth(raised)}</span>
            <span className="text-sm text-muted-foreground">
              ETH raised, {formatPercent(raised, target)}
            </span>
          </p>
          <PledgeBar
            donators={pledges.map(({ donator }) => donator)}
            donations={pledges.map(({ donation }) => donation)}
            target={target}
            className="mt-4 h-5"
          />

          <dl className="mt-6 grid grid-cols-3 gap-4">
            <CountBox title="ETH target" value={formatEth(target)} />
            <CountBox title="Donors" value={donors.length} />
            <CountBox title="Days left" value={Math.max(remaining, 0)} />
          </dl>
          <p className="mt-2 text-sm text-subtle">
            {remaining > 0 ? "Ends" : "Ended"} {formatDate(campaign.deadline)}
          </p>

          <div className="mt-6 border-t pt-6">
            <label className="flex flex-col gap-2">
              <span className="text-sm font-medium">Amount in ETH</span>
              <input
                type="number"
                placeholder="0.1"
                step="0.01"
                min="0"
                className="field h-11 tabular-nums"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
              />
            </label>
            <CustomButton
              btnType="button"
              title="Fund campaign"
              styles="mt-3 h-11 w-full text-base"
              handleClick={handleDonate}
            />
            <p className="mt-3 text-sm text-muted-foreground">
              This is a donation. You support the campaign because you believe in it, with
              no reward in return.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
};

// The campaign arrives through router state, so a refreshed or shared link has none.
const CampaignDetails = () => {
  const { state } = useLocation();

  if (state) return <Campaign campaign={state} />;

  return (
    <div className="max-w-md">
      <h1 className="text-2xl font-medium">Campaign not loaded</h1>
      <p className="mt-2 text-base text-muted-foreground">
        Open it from the campaign list to see its details
      </p>
      <Button asChild className="mt-6">
        <Link to="/home">All campaigns</Link>
      </Button>
    </div>
  );
};

export default CampaignDetails;
