import { useEffect, useRef } from "react";
import { ClerkProvider, SignIn, SignUp, Show, useClerk, useUser } from "@clerk/react";
import { publishableKeyFromHost } from "@clerk/react/internal";
import { shadcn } from "@clerk/themes";
import { Switch, Route, Redirect, useLocation, Router as WouterRouter } from "wouter";
import { queryClient } from "@/lib/queryClient";
import { QueryClientProvider, useQueryClient } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Landing from "@/pages/landing";
import Onboarding from "@/pages/onboarding";
import Dashboard from "@/pages/dashboard";
import Chat from "@/pages/chat";
import Inventory from "@/pages/inventory";
import Sales from "@/pages/sales";
import Finance from "@/pages/finance";
import Schemes from "@/pages/schemes";
import Compliance from "@/pages/compliance";
import Settings from "@/pages/settings";

const clerkPubKey = publishableKeyFromHost(
  window.location.hostname,
  import.meta.env.VITE_CLERK_PUBLISHABLE_KEY,
);

const clerkProxyUrl = import.meta.env.VITE_CLERK_PROXY_URL;

const basePath = import.meta.env.BASE_URL.replace(/\/$/, "");

function stripBase(path: string): string {
  return basePath && path.startsWith(basePath) ? path.slice(basePath.length) || "/" : path;
}

if (!clerkPubKey) {
  throw new Error("Missing VITE_CLERK_PUBLISHABLE_KEY in .env file");
}

const clerkAppearance = {
  theme: shadcn,
  cssLayerName: "clerk",
  options: {
    logoPlacement: "inside" as const,
    logoLinkUrl: basePath || "/",
    logoImageUrl: `${window.location.origin}${basePath}/logo.svg`,
  },
  variables: {
    colorPrimary: "hsl(158 60% 22%)",
    colorForeground: "hsl(160 30% 12%)",
    colorMutedForeground: "hsl(160 10% 40%)",
    colorDanger: "hsl(0 72% 51%)",
    colorBackground: "hsl(0 0% 100%)",
    colorInput: "hsl(0 0% 100%)",
    colorInputForeground: "hsl(160 30% 12%)",
    colorNeutral: "hsl(150 15% 87%)",
    fontFamily: "Inter, sans-serif",
    borderRadius: "0.5rem",
  },
  elements: {
    rootBox: "w-full flex justify-center",
    cardBox: "bg-white rounded-2xl w-[440px] max-w-full overflow-hidden shadow-lg",
    card: "!shadow-none !border-0 !bg-transparent !rounded-none",
    footer: "!shadow-none !border-0 !bg-transparent !rounded-none",
    headerTitle: "text-xl font-bold text-[hsl(160,30%,12%)]",
    headerSubtitle: "text-sm text-[hsl(160,10%,40%)]",
    socialButtonsBlockButtonText: "text-[hsl(160,30%,12%)] font-medium",
    formFieldLabel: "text-[hsl(160,30%,12%)] font-medium",
    footerActionLink: "text-[hsl(158,60%,22%)] font-semibold hover:text-[hsl(36,80%,45%)]",
    footerActionText: "text-[hsl(160,10%,40%)]",
    dividerText: "text-[hsl(160,10%,40%)]",
    identityPreviewEditButton: "text-[hsl(158,60%,22%)]",
    formFieldSuccessText: "text-[hsl(158,60%,22%)]",
    alertText: "text-[hsl(0,72%,51%)]",
    logoBox: "mb-2",
    logoImage: "h-10 w-10",
    socialButtonsBlockButton: "border border-[hsl(150,15%,87%)]",
    formButtonPrimary: "bg-[hsl(158,60%,22%)] hover:bg-[hsl(158,60%,18%)] text-white",
    formFieldInput: "border border-[hsl(150,15%,87%)] text-[hsl(160,30%,12%)]",
    footerAction: "text-[hsl(160,10%,40%)]",
    dividerLine: "bg-[hsl(150,15%,87%)]",
    alert: "border border-[hsl(0,72%,51%)]/30 bg-[hsl(0,72%,51%)]/5",
    otpCodeFieldInput: "border border-[hsl(150,15%,87%)] text-[hsl(160,30%,12%)]",
    formFieldRow: "mb-4",
    main: "gap-4",
  },
};

function SignInPage() {
  return (
    <div className="flex min-h-[100dvh] items-center justify-center bg-background px-4">
      <SignIn routing="path" path={`${basePath}/sign-in`} signUpUrl={`${basePath}/sign-up`} />
    </div>
  );
}

function SignUpPage() {
  return (
    <div className="flex min-h-[100dvh] items-center justify-center bg-background px-4">
      <SignUp routing="path" path={`${basePath}/sign-up`} signInUrl={`${basePath}/sign-in`} />
    </div>
  );
}

export function LogoutButton({ className }: { className?: string }) {
  const { signOut } = useClerk();
  return (
    <button
      type="button"
      className={className}
      onClick={() => signOut({ redirectUrl: basePath || "/" })}
    >
      Log out
    </button>
  );
}

function ClerkQueryClientCacheInvalidator() {
  const { addListener } = useClerk();
  const qc = useQueryClient();
  const prevUserIdRef = useRef<string | null | undefined>(undefined);

  useEffect(() => {
    const unsubscribe = addListener(({ user }) => {
      const userId = user?.id ?? null;
      if (prevUserIdRef.current !== undefined && prevUserIdRef.current !== userId) {
        qc.clear();
      }
      prevUserIdRef.current = userId;
    });
    return unsubscribe;
  }, [addListener, qc]);

  return null;
}

function HomeRedirect() {
  return (
    <>
      <Show when="signed-in">
        <Redirect to="/app" />
      </Show>
      <Show when="signed-out">
        <Landing />
      </Show>
    </>
  );
}

function ProtectedRoute({ component: Component }: { component: React.ComponentType }) {
  return (
    <>
      <Show when="signed-in">
        <Component />
      </Show>
      <Show when="signed-out">
        <Redirect to="/" />
      </Show>
    </>
  );
}

function AppRoutes() {
  return (
    <Switch>
      <Route path="/" component={HomeRedirect} />
      <Route path="/sign-in/*?" component={SignInPage} />
      <Route path="/sign-up/*?" component={SignUpPage} />
      <Route path="/onboarding" component={() => <ProtectedRoute component={Onboarding} />} />
      <Route path="/app" component={() => <ProtectedRoute component={Dashboard} />} />
      <Route path="/app/chat" component={() => <ProtectedRoute component={Chat} />} />
      <Route path="/app/inventory" component={() => <ProtectedRoute component={Inventory} />} />
      <Route path="/app/sales" component={() => <ProtectedRoute component={Sales} />} />
      <Route path="/app/finance" component={() => <ProtectedRoute component={Finance} />} />
      <Route path="/app/schemes" component={() => <ProtectedRoute component={Schemes} />} />
      <Route path="/app/compliance" component={() => <ProtectedRoute component={Compliance} />} />
      <Route path="/app/settings" component={() => <ProtectedRoute component={Settings} />} />
      <Route component={NotFound} />
    </Switch>
  );
}

function ClerkProviderWithRoutes() {
  const [, setLocation] = useLocation();

  return (
    <ClerkProvider
      publishableKey={clerkPubKey}
      proxyUrl={clerkProxyUrl}
      appearance={clerkAppearance}
      signInUrl={`${basePath}/sign-in`}
      signUpUrl={`${basePath}/sign-up`}
      localization={{
        signIn: {
          start: {
            title: "Welcome back",
            subtitle: "Sign in to your MSME Saathi account",
          },
        },
        signUp: {
          start: {
            title: "Create your account",
            subtitle: "Start growing your business with MSME Saathi",
          },
        },
      }}
      routerPush={(to) => setLocation(stripBase(to))}
      routerReplace={(to) => setLocation(stripBase(to), { replace: true })}
    >
      <QueryClientProvider client={queryClient}>
        <ClerkQueryClientCacheInvalidator />
        <TooltipProvider>
          <AppRoutes />
          <Toaster />
        </TooltipProvider>
      </QueryClientProvider>
    </ClerkProvider>
  );
}

export function useCurrentUser() {
  const { user, isLoaded } = useUser();
  return { user, isLoaded };
}

function App() {
  return (
    <WouterRouter base={basePath}>
      <ClerkProviderWithRoutes />
    </WouterRouter>
  );
}

export default App;
