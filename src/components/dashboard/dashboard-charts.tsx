"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

export interface ChartDatum {
  name: string;
  value: number;
  color: string;
}

interface ChartCardProps {
  title: string;
  description: string;
  data: ChartDatum[];
  loading?: boolean;
}

const tooltipStyle = {
  borderRadius: 12,
  border: "1px solid #F0DDE4",
  boxShadow: "0 4px 20px rgba(41,33,38,0.08)",
  fontSize: 13,
};

function ChartShell({
  title,
  description,
  loading,
  isEmpty,
  children,
}: {
  title: string;
  description: string;
  loading?: boolean;
  isEmpty: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-2xl border border-[#F0DDE4] bg-white p-5 shadow-sm sm:p-6">
      <h3 className="text-lg font-bold text-[#292126]">{title}</h3>
      <p className="mt-1 text-sm text-[#786B72]">{description}</p>

      <div className="mt-5 h-64 w-full">
        {loading ? (
          <div className="h-full w-full animate-pulse rounded-xl bg-[#F5EDEF]" />
        ) : isEmpty ? (
          <div className="flex h-full items-center justify-center rounded-xl border border-dashed border-[#F0DDE4] text-sm text-[#786B72]">
            No data to show yet.
          </div>
        ) : (
          children
        )}
      </div>
    </div>
  );
}

// Donut chart (status distribution)
export function DonutChartCard({
  title,
  description,
  data,
  loading,
}: ChartCardProps) {
  const total = data.reduce((sum, item) => sum + item.value, 0);

  return (
    <ChartShell
      title={title}
      description={description}
      loading={loading}
      isEmpty={total === 0}
    >
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            dataKey="value"
            nameKey="name"
            innerRadius={58}
            outerRadius={88}
            paddingAngle={3}
            stroke="none"
          >
            {data.map((item) => (
              <Cell key={item.name} fill={item.color} />
            ))}
          </Pie>

          <Tooltip contentStyle={tooltipStyle} />
          <Legend iconType="circle" wrapperStyle={{ fontSize: 13 }} />
        </PieChart>
      </ResponsiveContainer>
    </ChartShell>
  );
}

// Bar chart (comparison / trend)
export function BarChartCard({
  title,
  description,
  data,
  loading,
}: ChartCardProps) {
  const total = data.reduce((sum, item) => sum + item.value, 0);

  return (
    <ChartShell
      title={title}
      description={description}
      loading={loading}
      isEmpty={total === 0}
    >
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={data}
          margin={{ top: 8, right: 8, left: -20, bottom: 0 }}
        >
          <CartesianGrid
            strokeDasharray="3 3"
            vertical={false}
            stroke="#F0DDE4"
          />
          <XAxis
            dataKey="name"
            tickLine={false}
            axisLine={false}
            tick={{ fontSize: 12, fill: "#786B72" }}
          />
          <YAxis
            allowDecimals={false}
            tickLine={false}
            axisLine={false}
            tick={{ fontSize: 12, fill: "#786B72" }}
          />
          <Tooltip
            contentStyle={tooltipStyle}
            cursor={{ fill: "rgba(215,15,100,0.06)" }}
          />
          <Bar dataKey="value" radius={[8, 8, 0, 0]} maxBarSize={44}>
            {data.map((item) => (
              <Cell key={item.name} fill={item.color} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </ChartShell>
  );
}
