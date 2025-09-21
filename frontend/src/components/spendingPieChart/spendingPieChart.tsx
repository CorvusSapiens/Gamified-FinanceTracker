"use client"

import { Chart, useChart } from "@chakra-ui/charts"
import { Cell, Pie, PieChart, Tooltip } from "recharts"

const spendingPiechart = () => {
  const chart = useChart({
    data: [
      { name: "Food", value: 250, color: "blue.solid" },
      { name: "Grocery", value: 250, color: "orange.solid" },
      { name: "Rent", value: 300, color: "pink.solid" },
      { name: "Other", value: 200, color: "green.solid" },
    ],
  })

  return (
    <Chart.Root boxSize="250px" mx="auto" chart={chart}>
      <PieChart>
        <Tooltip
          cursor={false}
          animationDuration={100}
          content={<Chart.Tooltip hideLabel />}
        />
        <Pie
          isAnimationActive={false}
          data={chart.data}
          dataKey={chart.key("value")}
          labelLine={{ stroke: chart.color("border.emphasized") }}
          label={({ name, value }) => `${name}: ${value}`}
          innerRadius={50}
        >
          {chart.data.map((item) => (
            <Cell key={item.name} fill={chart.color(item.color)} />
          ))}
        </Pie>
      </PieChart>
    </Chart.Root>
  )
}
export default spendingPiechart;