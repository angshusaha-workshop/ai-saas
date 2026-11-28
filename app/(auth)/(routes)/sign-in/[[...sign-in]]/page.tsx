import { SignIn } from "@clerk/nextjs";

import WelcomeSplash from "@/components/welcome-splash";

export default function SignInPage() {
  return (
    <WelcomeSplash>
      <SignIn />
    </WelcomeSplash>
  );
}