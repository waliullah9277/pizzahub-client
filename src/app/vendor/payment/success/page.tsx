"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, Copy, Loader2, XCircle } from "lucide-react";
import { toast } from "sonner";

import { authClient } from "@/lib/auth-client";
import { buttonVariants } from "@/components/ui/button";
import PremiumBadge from "@/components/shared/premium-badge";
import {
  checkoutVerify,
  type PaymentReceipt,
} from "@/services/payment.service";

const formatAmount = (amount: number, currency: string) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: currency.toUpperCase(),
  }).format(amount);

const formatDate = (value: string) =>
  new Date(value).toLocaleString("en-US", {
    dateStyle: "medium",
    timeStyle: "short",
  });

const copyText = async (text: string) => {
  try {
    await navigator.clipboard.writeText(text);
    toast.success("Copied to clipboard.");
  } catch {
    toast.error("Failed to copy.");
  }
};

function Row({
  label,
  value,
  copyable = false,
}: {
  label: string;
  value: string;
  copyable?: boolean;
}) {
  return (
    <div className="flex items-start justify-between gap-4 border-b border-[#F0DDE4] py-3 last:border-0">
      <dt className="shrink-0 text-sm text-[#786B72]">{label}</dt>
      <dd className="flex min-w-0 items-center gap-2 text-right text-sm font-semibold text-[#292126]">
        <span className="break-all">{value}</span>
        {copyable && (
          <button
            type="button"
            onClick={() => copyText(value)}
            aria-label={`Copy ${label}`}
            className="shrink-0 text-[#786B72] transition hover:text-[#D70F64]"
          >
            <Copy size={15} />
          </button>
        )}
      </dd>
    </div>
  );
}

function SuccessContent() {
  const searchParams = useSearchParams();
  const sessionId = searchParams.get("session_id");
  const { refetch } = authClient.useSession();

  const [state, setState] = useState<"loading" | "success" | "error">(
    "loading",
  );
  const [message, setMessage] = useState("");
  const [receipt, setReceipt] = useState<Partial<PaymentReceipt> | null>(null);
  const hasRun = useRef(false);

  useEffect(() => {
    if (hasRun.current) return;
    hasRun.current = true;

    if (!sessionId) {
      setState("error");
      setMessage("Missing payment session.");
      return;
    }

    checkoutVerify(sessionId)
      .then((result) => {
        if (result.success) {
          setReceipt({
            transaction: result.transaction,
            vendor: result.vendor,
            expiresAt: result.expiresAt,
          });
          setState("success");
          // Navbar ও profile এ Premium badge সাথে সাথে দেখানোর জন্য
          refetch();
        } else {
          setState("error");
          setMessage(result.message || "Payment could not be verified.");
        }
      })
      .catch((error) => {
        setState("error");
        setMessage(
          error instanceof Error ? error.message : "Verification failed.",
        );
      });
  }, [sessionId, refetch]);

  const transaction = receipt?.transaction;
  const vendor = receipt?.vendor;
  const expiresAt = receipt?.expiresAt;

  return (
    <div className="mx-auto flex min-h-[60vh] max-w-lg flex-col items-center justify-center gap-4 px-4 py-10 text-center">
      {state === "loading" && (
        <>
          <Loader2 className="h-12 w-12 animate-spin text-primary" />
          <h1 className="text-2xl font-semibold">Verifying your payment...</h1>
        </>
      )}

      {state === "success" && (
        <>
          <CheckCircle2 className="h-12 w-12 text-green-600" />
          <h1 className="text-2xl font-semibold">Payment successful!</h1>
          <PremiumBadge />
          <p className="text-muted-foreground">
            Thank you{vendor?.name ? `, ${vendor.name}` : ""}. You can now
            publish unlimited menu items.
          </p>

          {(transaction || vendor) && (
            <dl className="mt-2 w-full rounded-2xl border border-[#F0DDE4] bg-white px-5 py-2 text-left">
              {vendor && (
                <>
                  <Row label="Name" value={vendor.name} />
                  {vendor.businessName && (
                    <Row label="Restaurant" value={vendor.businessName} />
                  )}
                  <Row label="Email" value={vendor.email} />
                </>
              )}

              {transaction && (
                <>
                  <Row label="Plan" value={transaction.plan.toUpperCase()} />
                  <Row
                    label="Amount"
                    value={formatAmount(
                      transaction.amount,
                      transaction.currency,
                    )}
                  />
                  <Row
                    label="Status"
                    value={transaction.status.toUpperCase()}
                  />
                  <Row label="Date" value={formatDate(transaction.createdAt)} />
                  {expiresAt && (
                    <Row label="Expires On" value={formatDate(expiresAt)} />
                  )}
                  <Row
                    label="Transaction ID"
                    value={transaction.transactionId}
                    copyable
                  />
                  {transaction.subscriptionId && (
                    <Row
                      label="Subscription ID"
                      value={transaction.subscriptionId}
                      copyable
                    />
                  )}
                </>
              )}
            </dl>
          )}

          <Link href="/vendor/dashboard" className={buttonVariants()}>
            Go to Dashboard
          </Link>
        </>
      )}

      {state === "error" && (
        <>
          <XCircle className="h-12 w-12 text-red-600" />
          <h1 className="text-2xl font-semibold">Verification failed</h1>
          <p className="text-muted-foreground">{message}</p>
          <Link
            href="/vendor/dashboard/subscription"
            className={buttonVariants({ variant: "outline" })}
          >
            Back to Subscription
          </Link>
        </>
      )}
    </div>
  );
}

export default function PaymentSuccessPage() {
  return (
    <Suspense fallback={null}>
      <SuccessContent />
    </Suspense>
  );
}
