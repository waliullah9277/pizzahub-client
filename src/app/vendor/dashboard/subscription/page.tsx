"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";
import { CalendarClock, Check, Crown, Loader2 } from "lucide-react";

import DashboardLayout from "@/components/dashboard/dashboard-layout";
import PremiumBadge from "@/components/shared/premium-badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  cancelSubscription,
  getSubscription,
  resumeSubscription,
  startCheckout,
  type SubscriptionInfo,
} from "@/services/payment.service";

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

const formatDate = (value: string) =>
  new Date(value).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });

export default function SubscriptionPage() {
  const [subscription, setSubscription] = useState<SubscriptionInfo | null>(
    null,
  );
  const [loading, setLoading] = useState(true);
  const [upgrading, setUpgrading] = useState(false);
  const [updating, setUpdating] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);

  useEffect(() => {
    const loadSubscription = async () => {
      try {
        const result = await getSubscription();
        setSubscription(result);
      } catch (error) {
        toast.error(
          error instanceof Error ? error.message : "Failed to load plan.",
        );
      } finally {
        setLoading(false);
      }
    };

    loadSubscription();
  }, []);

  const currentPlan = (subscription?.plan || "free").toLowerCase();
  const isPremium = currentPlan === "premium";

  const handleUpgrade = async () => {
    try {
      setUpgrading(true);

      const url = await startCheckout();
      window.location.href = url;
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Something went wrong.",
      );
      setUpgrading(false);
    }
  };

  const handleCancel = async () => {
    try {
      setUpdating(true);

      const result = await cancelSubscription();

      setSubscription((previous) =>
        previous
          ? {
              ...previous,
              cancelAtPeriodEnd: true,
              expiresAt: result.expiresAt || previous.expiresAt,
            }
          : previous,
      );

      setConfirmOpen(false);
      toast.success(result.message);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Failed to cancel.");
    } finally {
      setUpdating(false);
    }
  };

  const handleResume = async () => {
    try {
      setUpdating(true);

      const result = await resumeSubscription();

      setSubscription((previous) =>
        previous
          ? {
              ...previous,
              cancelAtPeriodEnd: false,
              expiresAt: result.expiresAt || previous.expiresAt,
            }
          : previous,
      );

      toast.success(result.message);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Failed to resume.");
    } finally {
      setUpdating(false);
    }
  };

  return (
    <DashboardLayout
      role="vendor"
      title="Subscription"
      description="Manage your PizzaHub plan."
    >
      {loading ? (
        <div className="flex items-center justify-center py-20">
          <Loader2 className="h-8 w-8 animate-spin text-[#D70F64]" />
        </div>
      ) : (
        <div className="space-y-6">
          {/* Current Plan Status */}
          <div className="rounded-2xl border border-[#F0DDE4] bg-white p-6">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-sm text-[#786B72]">Current plan</p>

                <div className="mt-2 flex items-center gap-3">
                  <h2 className="text-2xl font-bold capitalize text-[#292126]">
                    {currentPlan}
                  </h2>
                  {isPremium && <PremiumBadge />}
                </div>

                {isPremium && subscription?.expiresAt ? (
                  <p
                    className={`mt-3 flex items-center gap-2 text-sm ${
                      subscription.cancelAtPeriodEnd
                        ? "text-amber-700"
                        : "text-[#786B72]"
                    }`}
                  >
                    <CalendarClock size={16} />
                    {subscription.cancelAtPeriodEnd
                      ? `Auto-renewal is off. Premium ends on ${formatDate(subscription.expiresAt)}.`
                      : `Renews automatically on ${formatDate(subscription.expiresAt)}.`}
                  </p>
                ) : (
                  <p className="mt-3 text-sm text-[#786B72]">
                    {isPremium
                      ? "Your Premium plan is active."
                      : "Upgrade to Premium to publish unlimited menu items."}
                  </p>
                )}
              </div>

              {isPremium &&
                (subscription?.cancelAtPeriodEnd ? (
                  <Button onClick={handleResume} disabled={updating}>
                    {updating ? "Updating..." : "Resume Auto-Renewal"}
                  </Button>
                ) : (
                  <Button
                    variant="outline"
                    onClick={() => setConfirmOpen(true)}
                    disabled={updating}
                    className="border-red-200 text-red-600 hover:bg-red-50 hover:text-red-700"
                  >
                    Cancel Subscription
                  </Button>
                ))}
            </div>
          </div>

          {/* Plans */}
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

                  {plan.key === "premium" && !isPremium && (
                    <Button
                      className="mt-6"
                      onClick={handleUpgrade}
                      disabled={upgrading}
                    >
                      {upgrading
                        ? "Redirecting to Stripe..."
                        : "Upgrade to Premium"}
                    </Button>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Cancel Confirmation */}
      <Dialog open={confirmOpen} onOpenChange={setConfirmOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Cancel your subscription?</DialogTitle>
            <DialogDescription>
              Auto-renewal will be turned off. You keep Premium
              {subscription?.expiresAt
                ? ` until ${formatDate(subscription.expiresAt)}`
                : " until the current period ends"}
              , then your account returns to the Free plan (max 3 active menu
              items).
            </DialogDescription>
          </DialogHeader>

          <div className="flex justify-end gap-3">
            <Button
              variant="outline"
              onClick={() => setConfirmOpen(false)}
              disabled={updating}
            >
              Keep Premium
            </Button>

            <Button
              onClick={handleCancel}
              disabled={updating}
              className="bg-red-600 text-white hover:bg-red-700"
            >
              {updating ? "Cancelling..." : "Yes, Cancel"}
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </DashboardLayout>
  );
}
