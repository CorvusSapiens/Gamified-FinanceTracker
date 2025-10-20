"use client";
import { Box } from "@chakra-ui/react";
import { Chart, useChart } from "@chakra-ui/charts";
import { Cell, Pie, PieChart, Tooltip } from "recharts";
import SpendingCategory from "./spendingCategory";
import { useState, useEffect, useMemo } from "react";
import dayjs from "dayjs";

type SpendingPiechartProps = {
  color?: "white" | "grey";
  startDate?: Date;
  endDate?: Date;
};

interface SpendingData {
  category: string;
  totalAmount: number;
}

const SpendingPiechart = ({ color = "white", startDate, endDate }: SpendingPiechartProps) => {
  const bgColor = color === "grey" ? "#F2F2F2" : "#FFF";

  // Default to current week if no dates provided
  const [range, setRange] = useState<{ start: Date; end: Date }>(getCurrentWeekRange());
  const [spendingData, setSpendingData] = useState<SpendingData[]>([]);

  const chartData = useMemo(
    () =>
      spendingData.map((item, index) => ({
        name: item.category,
        value: Number(item.totalAmount),
        color: getColor(index),
      })),
    [spendingData]
  );

  const chart = useChart({ data: chartData });

  function getCurrentWeekRange() {
    const now = new Date();
    const day = now.getDay(); // 0 (Sun) to 6 (Sat)
    const diffToMonday = day === 0 ? -6 : 1 - day; 
    const monday = new Date(now);
    monday.setDate(now.getDate() + diffToMonday);
    monday.setHours(0, 0, 0, 0);

    const sunday = new Date(monday);
    sunday.setDate(monday.getDate() + 6);
    sunday.setHours(23, 59, 59, 999);

    return { start: monday, end: sunday };
  }

  useEffect(() => {
    if (startDate && endDate) {
      setRange({ start: startDate, end: endDate });
    }
  }, [startDate, endDate]);

  useEffect(() => {
    async function fetchSpending() {
      const start = startDate || new Date();
      const end = endDate || new Date();
      const startStr = dayjs(start).format("YYYY-MM-DD"); // yyyy-MM-dd
      const endStr = dayjs(end).format("YYYY-MM-DD");     // yyyy-MM-dd

      try {
        const res = await fetch(
          `http://localhost:8080/api/transaction/summary?startDate=${startStr}&endDate=${endStr}`,
          {
            headers: {
              "Authorization": `Bearer ${localStorage.getItem("token")}`,
              "Content-Type": "application/json",
            },
          }
        );
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data: SpendingData[] = await res.json();
        setSpendingData(data);
      } catch (err) {
        console.error("Failed to fetch spending data", err);
      }
    }
    fetchSpending();
  }, [startDate, endDate]);

  function getColor(index: number) {
    const colors = [
      "#4C6FFF", "#FF7A00", "#FF4C4C", "#2DD4BF",
      "#A855F7", "#EAB308", "#22C55E", "#EC4899",
      "#3B82F6", "#F97316", "#14B8A6", "#8B5CF6",
      "#F59E0B", "#10B981", "#F43F5E", "#6366F1",
    ];
    return colors[index % colors.length];
  }

  return (
  <Box w="100%" boxShadow="none" borderRadius="2xl" p={4} style={{ backgroundColor: bgColor }}>
    {spendingData.length === 0 ? (
      <Box textAlign="center" py={20} color="gray.500">
        No data for the selected period
      </Box>
    ) : (
      <>
        <Chart.Root boxSize="250px" mx="auto" chart={chart}>
          <PieChart>
            <Tooltip cursor={false} animationDuration={100} content={<Chart.Tooltip hideLabel />} />
            <Pie
              isAnimationActive={false}
              data={chart.data}
              dataKey={chart.key("value")}
              nameKey="name"
              label={({ name, value }) => `${name}: ${value}`}
              innerRadius={50}
            >
              {chart.data.map((item) => (
                <Cell key={item.name} fill={item.color} />
              ))}
            </Pie>
          </PieChart>
        </Chart.Root>

        <SpendingCategory data={spendingData} colors={chartData.map(d => d.color)} />
      </>
    )}
  </Box>
  );
};

export default SpendingPiechart;
