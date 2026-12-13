import { Ban, Check, Clock, X } from "lucide-react";

type OrderStatus = "pending" | "accepted" | "rejected" | "cancelled";

interface OrderTimelineProps {
  status: OrderStatus;
  createdAt: string;
  updatedAt?: string;
}

type Tone = "done" | "current" | "failed" | "cancelled";

interface TimelineStep {
  title: string;
  description: string;
  time?: string;
  tone: Tone;
}

const formatDateTime = (value?: string) => {
  if (!value) return "";

  return new Date(value).toLocaleString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};

const toneStyles: Record<Tone, string> = {
  done: "bg-green-100 text-green-600",
  current: "animate-pulse bg-amber-100 text-amber-600",
  failed: "bg-red-100 text-red-600",
  cancelled: "bg-gray-100 text-gray-500",
};

const toneIcons = {
  done: Check,
  current: Clock,
  failed: X,
  cancelled: Ban,
};

const buildSteps = ({
  status,
  createdAt,
  updatedAt,
}: OrderTimelineProps): TimelineStep[] => {
  const steps: TimelineStep[] = [
    {
      title: "Order placed",
      description: "Your order was sent to the restaurant.",
      time: createdAt,
      tone: "done",
    },
  ];

  if (status === "pending") {
    steps.push({
      title: "Waiting for confirmation",
      description: "The restaurant will accept or reject your order soon.",
      tone: "current",
    });
  }

  if (status === "accepted") {
    steps.push({
      title: "Order accepted",
      description: "The restaurant accepted your order.",
      time: updatedAt,
      tone: "done",
    });
  }

  if (status === "rejected") {
    steps.push({
      title: "Order rejected",
      description: "The restaurant could not accept this order.",
      time: updatedAt,
      tone: "failed",
    });
  }

  if (status === "cancelled") {
    steps.push({
      title: "Order cancelled",
      description: "This order was cancelled.",
      time: updatedAt,
      tone: "cancelled",
    });
  }

  return steps;
};

export default function OrderTimeline(props: OrderTimelineProps) {
  const steps = buildSteps(props);

  return (
    <ol>
      {steps.map((step, index) => {
        const Icon = toneIcons[step.tone];
        const isLast = index === steps.length - 1;

        return (
          <li key={step.title} className="relative flex gap-4 pb-6 last:pb-0">
            {!isLast && (
              <span
                aria-hidden="true"
                className="absolute left-4 top-9 h-[calc(100%-2.25rem)] w-0.5 -translate-x-1/2 bg-[#F0DDE4]"
              />
            )}

            <span
              className={`relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${toneStyles[step.tone]}`}
            >
              <Icon size={16} />
            </span>

            <div className="min-w-0">
              <p className="text-sm font-semibold text-[#292126]">
                {step.title}
              </p>

              <p className="mt-0.5 text-sm text-[#786B72]">
                {step.description}
              </p>

              {step.time && (
                <p className="mt-1 text-xs text-[#A1959B]">
                  {formatDateTime(step.time)}
                </p>
              )}
            </div>
          </li>
        );
      })}
    </ol>
  );
}
