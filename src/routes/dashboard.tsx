import { createFileRoute, Link, Outlet, redirect } from "@tanstack/react-router";
import { Dumbbell, HeartPulse, UsersRound, UserRound, ArrowRight, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { accountQuery, useAccount } from "@/components/dashboard/use-account";
import { readPendingPlan } from "@/lib/pending-plan";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/dashboard")({
  ssr: false,
  beforeLoad: async () => {
    const { data } = await supabase.auth.getUser();
    if (!data.user && !readPendingPlan()) throw redirect({ to: "/" });
  },
  loader: ({ context }) => context.queryClient.ensureQueryData(accountQuery),
  head: () => ({ meta: [
    { title: "My Dashboard — Your 30-Day Fitness Plan" },
    { name: "description", content: "Your workouts, recovery guide, community chat and profile in one place." },
    { property: "og:title", content: "My Dashboard — Your 30-Day Fitness Plan" },
    { property: "og:description", content: "Workouts, recovery, community and profile." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ] }),
  pendingComponent: () => <main className="plan-loading"><p role="status"><Loader2 className="plan-loading-spin" /> Loading your dashboard…</p></main>,
  errorComponent: ({ reset }) => <main className="dash-empty"><h1>Your dashboard didn't load</h1><Button variant="next" onClick={reset}>Try again</Button></main>,
  component: DashboardLayout,
});

const tabs = [
  { to: "/dashboard", label: "Workout", icon: Dumbbell, exact: true, tone: "workout" },
  { to: "/dashboard/recovery", label: "Recovery", icon: HeartPulse, exact: false, tone: "recovery" },
  { to: "/dashboard/community", label: "Community", icon: UsersRound, exact: false, tone: "community" },
  { to: "/dashboard/me", label: "Me", icon: UserRound, exact: false, tone: "me" },
] as const;

function DashboardLayout() {
  const { data: account } = useAccount();
  return <div className="dash">
    <div className="dash-content">
      {account && !account.fitness ? <main className="dash-empty">
        <p className="plan-eyebrow">Welcome, {account.profile.display_name}</p>
        <h1>Let's build your plan</h1>
        <p>Answer a few quick questions and your 30-day plan, recovery guide and profile will appear here.</p>
        <Button variant="next" asChild><Link to="/">Start now<ArrowRight /></Link></Button>
      </main> : <Outlet />}
    </div>
    <nav className="dash-nav" aria-label="Dashboard sections">
      {tabs.map(({ to, label, icon: Icon, exact, tone }) => <Link key={to} to={to} className={`dash-nav-link dash-nav-${tone}`} activeProps={{ className: "is-active", "aria-current": "page" }} activeOptions={{ exact, includeSearch: false }}>
        <span className="dash-nav-icon"><Icon aria-hidden="true" /></span><span>{label}</span>
      </Link>)}
    </nav>
  </div>;
}
