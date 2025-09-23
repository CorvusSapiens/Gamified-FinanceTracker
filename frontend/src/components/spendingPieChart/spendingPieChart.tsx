"use client"
import { Box} from "@chakra-ui/react";
import { Chart, useChart } from "@chakra-ui/charts"
import { Cell, Pie, PieChart, Tooltip } from "recharts"
import SpendingCategory from "./spendingCategory";

type SpendingPiechartProps = {
  color?: "white" | "grey";
};

const spendingPiechart = ({ color = "white" }: SpendingPiechartProps) => {
  const bgColor = color === "grey" ? "#F2F2F2" : "#FFF";

  const chart = useChart({
    data: [
      { name: "Food", value: 250, color: "blue.solid" },
      { name: "Grocery", value: 250, color: "orange.solid" },
      { name: "Rent", value: 300, color: "pink.solid" },
      { name: "Other", value: 200, color: "green.solid" },
    ],
  })

  return (
    <Box 
      w="100%" boxShadow="none" borderRadius="2xl" p={4} 
      style={{ backgroundColor: bgColor }}
    >
      <Chart.Root 
        boxSize="250px" 
        mx="auto" 
        chart={chart}
      >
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
      <SpendingCategory />
    </Box>
  )
}
export default spendingPiechart;