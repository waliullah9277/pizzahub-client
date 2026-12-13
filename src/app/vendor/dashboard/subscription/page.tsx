"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Check, Crown } from "lucide-react";
import DashboardLayout from "@/components/dashboard/dashboard-layout";
import { Button } from "@/components/ui/button";
import { getVendorDashboardStats } from "@/services/order.service";
import { startCheckout } from "@/services/payment.service";

const plans = [
  {
    key: "free",
    name: "Free",
    features: [
      "Max 3 active menu items",
      "Basic vendor dashboard",
      "Order management",
    ],
  },
  {
    key: "premium",
    name: "Premium",
    features: [
      "Unlimited active menu items",
      "Premium vendor badge",
      "Featured menu placement",
      "All Free features",
    ],
  },
];

export default function SubscriptionPage() {
  const [currentPlan, setCurrentPlan] = useState("free");
  const [loading, setLoading] = useState(true);
  const [processing, setProcessing] = useState(false);

  useEffect(() => {
    const loadPlan = async () => {
      try {
        const response = await getVendorDashboardStats();
        setCurrentPlan(
          (response.stats.subscriptionPlan || "free").toLowerCase(),
        );
      } catch (error) {
        toast.error(
          error instanceof Error ? error.message : "Failed to load plan.",
        );
      } finally {
        setLoading(false);
      }
    };
    loadPlan();
  }, []);

  const handleUpgrade = async () => {
    try {
      setProcessing(true);
      const url = await startCheckout();
      window.location.href = url;
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Something went wrong.",
      );
      setProcessing(false);
    }
  };

  return (
    <DashboardLayout
      role="vendor"
      title="Subscription"
      description="Manage your PizzaHub plan."
    >
      {loading ? (
        <p className="text-sm text-muted-foreground">Loading your plan...</p>
      ) : (
        <div className="grid gap-6 md:grid-cols-2">
          {plans.map((plan) => {
            const isCurrent = currentPlan === plan.key;
            return (
              <div
                key={plan.key}
                className="flex flex-col rounded-2xl border bg-white p-6 shadow-sm"
              >
                <div className="flex items-center gap-2">
                  {plan.key === "premium" && (
                    <Crown className="h-5 w-5 text-primary" />
                  )}
                  <h3 className="text-xl font-semibold">{plan.name}</h3>
                  {isCurrent && (
                    <span className="ml-auto rounded-full bg-green-100 px-3 py-1 text-xs font-medium text-green-700">
                      Current plan
                    </span>
                  )}
                </div>

                <ul className="mt-5 flex-1 space-y-3 text-sm">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-green-600" />
                      {feature}
                    </li>
                  ))}
                </ul>

                {plan.key === "premium" && currentPlan !== "premium" && (
                  <Button
                    className="mt-6"
                    onClick={handleUpgrade}
                    disabled={processing}
                  >
                    {processing
                      ? "Redirecting to Stripe..."
                      : "Upgrade to Premium"}
                  </Button>
                )}
              </div>
            );
          })}
        </div>
      )}
    </DashboardLayout>
  );
}
