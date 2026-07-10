"use client";

import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from "recharts";
import { hourlySales } from "@/lib/data";

export function RevenueArea() {
  return (
    <ResponsiveContainer width="100%" height={260}>
      <AreaChart data={hourlySales}>
        <defs>
          <linearGradient id="revenue" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#3AC47D" stopOpacity={0.45} />
            <stop offset="95%" stopColor="#3AC47D" stopOpacity={0.02} />
          </linearGradient>
        </defs>
        <CartesianGrid stroke="rgba(100,116,139,.18)" vertical={false} />
        <XAxis dataKey="hour" tickLine={false} axisLine={false} />
        <YAxis hide />
        <Tooltip
          contentStyle={{
            border: "1px solid rgba(255,255,255,.5)",
            borderRadius: 18,
            background: "rgba(255,255,255,.82)",
            backdropFilter: "blur(20px)"
          }}
        />
        <Area
          type="monotone"
          dataKey="revenue"
          stroke="#3AC47D"
          strokeWidth={3}
          fill="url(#revenue)"
        />
      </AreaChart>
    </ResponsiveContainer>
  );
}

export function CategoryBars() {
  const data = [
    { name: "Coffee", value: 42 },
    { name: "Breakfast", value: 31 },
    { name: "Lunch", value: 54 },
    { name: "Dessert", value: 22 }
  ];

  return (
    <ResponsiveContainer width="100%" height={240}>
      <BarChart data={data}>
        <CartesianGrid stroke="rgba(100,116,139,.18)" vertical={false} />
        <XAxis dataKey="name" tickLine={false} axisLine={false} />
        <YAxis hide />
        <Tooltip
          contentStyle={{
            border: "1px solid rgba(255,255,255,.5)",
            borderRadius: 18,
            background: "rgba(255,255,255,.82)",
            backdropFilter: "blur(20px)"
          }}
        />
        <Bar dataKey="value" fill="#11131A" radius={[12, 12, 4, 4]} />
      </BarChart>
    </ResponsiveContainer>
  );
}
