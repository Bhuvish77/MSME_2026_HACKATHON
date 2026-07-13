import { Link } from "wouter";
import { Button } from "@/components/ui/button";

export default function Landing() {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="flex items-center justify-between px-6 py-4 border-b">
        <div className="flex items-center gap-2 font-bold text-lg text-primary">
          <img src="/logo.svg" alt="MSME Saathi" className="h-8 w-8" />
          MSME Saathi
        </div>
        <div className="flex gap-3">
          <Link href="/sign-in">
            <Button variant="outline">Sign In</Button>
          </Link>
          <Link href="/sign-up">
            <Button>Get Started</Button>
          </Link>
        </div>
      </header>
      <main className="flex-1 flex items-center justify-center px-6 py-20">
        <div className="max-w-2xl text-center space-y-6">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground">
            Your AI Co-Pilot for Growing Your Business
          </h1>
          <p className="text-lg text-muted-foreground">
            MSME Saathi helps Indian small businesses track sales, manage inventory, plan
            finances, discover government schemes, and stay GST-compliant — all with an AI
            assistant by your side.
          </p>
          <div className="flex gap-4 justify-center">
            <Link href="/sign-up">
              <Button size="lg">Start Free</Button>
            </Link>
            <Link href="/sign-in">
              <Button size="lg" variant="outline">
                I already have an account
              </Button>
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
