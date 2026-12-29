import { Link } from "react-router-dom";
import { SignUp } from "@clerk/clerk-react";

import { clerkAppearance } from "@/lib/clerk";
import Logo from "./Logo";

const Signup = () => (
  <main className="paper flex min-h-screen flex-col items-center justify-center gap-8 bg-background px-4 py-12 text-foreground">
    <Link to="/" className="focus-ring rounded-md">
      <Logo />
    </Link>
    <SignUp
      path="/sign-up"
      routing="path"
      signInUrl="/sign-in"
      fallbackRedirectUrl="/home"
      forceRedirectUrl="/home"
      appearance={clerkAppearance}
    />
  </main>
);

export default Signup;
