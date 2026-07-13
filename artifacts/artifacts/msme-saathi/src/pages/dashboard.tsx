import { useGetDashboardSummary } from "@workspace/api-client-react";
import AppLayout from "@/components/app-layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { AlertTriangle, TrendingDown, TrendingUp } from "lucide-react";

function formatCurrency(n: number) {
  return `₹${n.toLocaleString("en-IN", { maximumFractionDigits: 0 })}`;
}

export default function Dashboard() {
  const { data, isLoading } = useGetDashboardSummary();

  return (
    <AppLayout>
      <div className="space-y-6 max-w-5xl">
        <div>
          <h1 className="text-2xl font-bold">
            {isLoading ? "Loading..." : `Welcome back, ${data?.businessName}`}
          </h1>
          <p className="text-muted-foreground text-sm mt-1">
            Here's how your business is doing today.
          </p>
        </div>

        {!isLoading && data && (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm text-muted-foreground font-medium">
                    Health Score
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-primary">{data.healthScore}/100</div>
                  <Progress value={data.healthScore} className="mt-2" />
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm text-muted-foreground font-medium">
                    Revenue This Month
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold">{formatCurrency(data.revenueThisMonth)}</div>
                  <div
                    className={`flex items-center gap-1 text-sm mt-1 ${data.revenueChangePercent >= 0 ? "text-primary" : "text-destructive"}`}
                  >
                    {data.revenueChangePercent >= 0 ? (
                      <TrendingUp className="h-4 w-4" />
                    ) : (
                      <TrendingDown className="h-4 w-4" />
                    )}
                    {data.revenueChangePercent}% vs last month
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm text-muted-foreground font-medium">
                    Cash Flow
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold">{formatCurrency(data.cashFlow)}</div>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm text-muted-foreground font-medium">
                    Low Stock Items
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold flex items-center gap-2">
                    {data.lowStockCount}
                    {data.lowStockCount > 0 && (
                      <AlertTriangle className="h-5 w-5 text-accent" />
                    )}
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle className="text-base">Today's Insight</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-foreground">{data.insightOfTheDay}</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-base">Upcoming Compliance Deadlines</CardTitle>
              </CardHeader>
              <CardContent>
                {data.upcomingDeadlines.length === 0 ? (
                  <p className="text-sm text-muted-foreground">
                    No upcoming deadlines. You're all caught up.
                  </p>
                ) : (
                  <div className="space-y-2">
                    {data.upcomingDeadlines.map((task) => (
                      <div
                        key={task.id}
                        className="flex items-center justify-between border rounded-md px-3 py-2"
                      >
                        <div>
                          <div className="text-sm font-medium">{task.title}</div>
                          <div className="text-xs text-muted-foreground">
                            Due {new Date(task.dueDate).toLocaleDateString("en-IN")}
                          </div>
                        </div>
                        <Badge variant="outline">{task.type}</Badge>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </>
        )}
      </div>
    </AppLayout>
  );
}
