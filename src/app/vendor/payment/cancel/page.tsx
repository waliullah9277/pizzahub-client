import Link from "next/link";
import { XCircle } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";

export default function PaymentCancelPage() {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-md flex-col items-center justify-center gap-4 px-4 text-center">
      <XCircle className="h-12 w-12 text-red-600" />
      <h1 className="text-2xl font-semibold">Payment cancelled</h1>
      <p className="text-muted-foreground">
        No charge was made. You can try again anytime.
      </p>
      <Link href="/vendor/dashboard/subscription" className={buttonVariants()}>
        Back to Subscription
      </Link>
    </div>
  );
}
