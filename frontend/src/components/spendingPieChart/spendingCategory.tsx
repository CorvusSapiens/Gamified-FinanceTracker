"use client"

import { Chart, useChart } from "@chakra-ui/charts"
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts"

const spendingCategory = () => {
  const chart = useChart({
    data: [
      { Food: 250, Budget: 300 ,title: "Food"},
      { Grocery: 250, Budget: 300 ,title: "Grocery"},
      { Rent: 300, Budget: 300 ,title: "Rent"},
      { Other: 200, Budget: 300 ,title: "Other"},
    ],
    series: [
      { name: "Food", color: "blue.solid", stackId: "a" },
      { name: "Grocery", color: "orange.solid", stackId: "a" },
      { name: "Rent", color: "pink.solid", stackId: "a" },
      { name: "Other", color: "green.solid", stackId: "a" },],
  })

  return (
    <Chart.Root maxH="md" chart={chart}>
      <BarChart layout="vertical" data={chart.data}>
        <CartesianGrid stroke={chart.color("border.muted")} vertical={false} />
        <XAxis hide={true} type="number" axisLine={false} tickLine={false} />
        <YAxis
        axisLine={false} tickLine={false}
          type="category"
          dataKey={chart.key("title")}
          orientation="left"
          stroke={chart.color("border")}
          tickFormatter={(value) =>
            typeof value === "string" ? value : value
          }
        />
        <Tooltip
          cursor={{ fill: chart.color("bg.muted") }}
          animationDuration={100}
          content={<Chart.Tooltip />}
        />
        
        {chart.series.map((item) => (
          <Bar
            barSize={30}
            isAnimationActive={false}
            key={item.name}
            dataKey={chart.key(item.name)}
            fill={chart.color(item.color)}
            stroke={chart.color(item.color)}
            stackId={item.stackId}
            label={{ position: "right" }} 

          />
        ))}
      </BarChart>
    </Chart.Root>
  )
}
export default spendingCategory;