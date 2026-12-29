import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import { CONTRACT_URL, getDataForStart } from "@/constants/dataForStart";
import CampaignList from "./CampaignCard";
import HeroNavbar from "./HeroNavbar";
import Logo from "./Logo";
import PledgeSheet from "./PledgeSheet";
import { Button } from "./ui/button";

const reasons = [
  {
    title: "Transparent transactions",
    text: "Every donation is recorded on the blockchain, where it cannot be edited or removed.",
  },
  {
    title: "A public smart contract",
    text: "Donations are made through one contract that anyone can inspect. The contract does not hold the money itself.",
    link: { href: CONTRACT_URL, label: "View the contract" },
  },
  {
    title: "Low fees",
    text: "There are no intermediaries taking a cut, so more of each donation goes to the campaign.",
  },
];

const footer = [
  {
    title: "Resources",
    links: [
      { label: "SmartPledge", href: "/" },
      { label: "About", href: "#about" },
    ],
  },
  {
    title: "Follow us",
    links: [
      { label: "GitHub", href: "https://github.com/Jain-Sameer/crowdfund-client" },
      { label: "Discord", href: "https://discord.gg/4eeurUVvTy" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy policy", href: "#" },
      { label: "Terms and conditions", href: "#" },
    ],
  },
];

const container = "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8";
const heading = "font-display text-3xl font-medium leading-tight tracking-tight sm:text-4xl";

const HeroSection = () => {
  const [campaigns, setCampaigns] = useState([]);
  const [status, setStatus] = useState("loading");

  useEffect(() => {
    getDataForStart()
      .then((data) => {
        setCampaigns(data);
        setStatus("ready");
      })
      .catch((error) => {
        console.error("Error fetching campaigns:", error);
        setStatus("error");
      });
  }, []);

  const featured = [...campaigns].sort(
    (a, b) => b.donations.length - a.donations.length
  )[0];

  return (
    <div className="paper min-h-screen bg-background text-foreground">
      <HeroNavbar />

      <main>
        <section
          className={`${container} grid items-center gap-12 pb-20 pt-12 lg:min-h-[calc(100vh-64px)] lg:grid-cols-2 lg:gap-16 lg:pb-16 lg:pt-8`}
        >
          <div>
            <h1 className="max-w-xl font-display text-[40px] font-medium leading-[1.05] tracking-[-0.02em] sm:text-6xl sm:leading-[1.05]">
              Back a cause and see every pledge it gets
            </h1>
            <p className="mt-6 max-w-lg text-pretty text-lg leading-7 text-muted-foreground">
              SmartPledge collects donations in ETH for charities and projects. Each one
              goes on a public record that anyone can check.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg">
                <Link to="/charities">Donate to a charity</Link>
              </Button>
              <Button asChild size="lg" variant="secondary">
                <Link to="/projects">Back a project</Link>
              </Button>
            </div>
          </div>
          <PledgeSheet campaign={featured} />
        </section>

        <section id="about" className="scroll-mt-4 border-t">
          <div className={`${container} grid gap-10 py-20 lg:grid-cols-3 lg:gap-16 lg:py-24`}>
            <h2 className={heading}>Why use SmartPledge</h2>
            <dl className="divide-y lg:col-span-2">
              {reasons.map(({ title, text, link }) => (
                <div
                  key={title}
                  className="grid gap-2 py-6 first:pt-0 last:pb-0 sm:grid-cols-[1fr_2fr] sm:gap-8"
                >
                  <dt className="text-lg font-medium leading-7">{title}</dt>
                  <dd className="text-base leading-7 text-muted-foreground">
                    {text}
                    {link && (
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noreferrer"
                        className="focus-ring mt-2 block w-fit rounded-sm text-primary underline underline-offset-4"
                      >
                        {link.label}
                      </a>
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className="border-t">
          <div className={`${container} py-20 lg:py-24`}>
            <h2 className={`${heading} max-w-xl`}>Find a fundraiser you care about</h2>
            <p className="mt-4 max-w-xl text-base text-muted-foreground">
              Each segment in a bar is one donation, and each color is one donor
            </p>
            <div className="mt-12">
              <CampaignList campaigns={campaigns} status={status} />
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t">
        <div className={`${container} py-12`}>
          <div className="flex flex-col justify-between gap-10 md:flex-row">
            <Link to="/" className="focus-ring self-start rounded-md">
              <Logo />
            </Link>
            <div className="grid grid-cols-2 gap-x-16 gap-y-8 sm:grid-cols-3">
              {footer.map(({ title, links }) => (
                <div key={title}>
                  <h2 className="text-sm font-medium">{title}</h2>
                  <ul className="mt-3 flex flex-col gap-2 text-sm text-muted-foreground">
                    {links.map(({ label, href }) => (
                      <li key={label}>
                        <a
                          href={href}
                          className="focus-ring rounded-sm transition-colors duration-150 hover:text-foreground"
                        >
                          {label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
          <p className="mt-12 text-sm text-subtle">© 2024 SmartPledge</p>
        </div>
      </footer>
    </div>
  );
};

export default HeroSection;
