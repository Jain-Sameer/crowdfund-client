import { Link } from "react-router-dom";
import { SignIn } from "@clerk/clerk-react";

import { clerkAppearance } from "@/lib/clerk";
import Logo from "./Logo";

const Login = () => (
  <main className="paper flex min-h-screen flex-col items-center justify-center gap-8 bg-background px-4 py-12 text-foreground">
    <Link to="/" className="focus-ring rounded-md">
      <Logo />
    </Link>
    <SignIn
      path="/sign-in"
      signUpUrl="/sign-up"
      afterSignOutUrl="/"
      fallbackRedirectUrl="/home"
      appearance={clerkAppearance}
    />
  </main>
);

export default Login;
