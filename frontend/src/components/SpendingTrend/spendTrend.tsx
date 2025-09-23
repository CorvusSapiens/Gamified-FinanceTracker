
import { Chart, useChart } from "@chakra-ui/charts"
import {
    // CartesianGrid,
    // Legend,
    Line,
    LineChart as ReLineChart,
    Tooltip,
    XAxis,
    YAxis,
} from "recharts"
import { Box, Text, Flex } from "@chakra-ui/react"

type SpendTrendProps = {
  color?: "white" | "grey";   // 👈 定义一个可选的颜色属性
};

const SpendTrend = ({color = "white"}:SpendTrendProps) => {
    const bgColor = color === "grey" ? "#F2F2F2" : "#FFF";

    const chart = useChart({
        data: [
            { income: 30, expense: 50, day: "Mon" },
            { income: 25, expense: 70, day: "Tue" },
            { income: 35, expense: 65, day: "Wed" },
            { income: 45, expense: 60, day: "Thu" },
            { income: 60, expense: 50, day: "Fri" },
            { income: 70, expense: 40, day: "Sat" },
            { income: 40, expense: 45, day: "Sun" },
        ],
        series: [
            { name: "income", color: "green.400" },
            { name: "expense", color: "red.600" },
        ],
    })

    return (
        <Box 
            h="300px"
            boxShadow="none" 
            borderRadius="2xl" 
            p={4} style={{ backgroundColor: bgColor }}
        >
            <Flex justify="space-between" align="center" mb={2}>
                <Text fontSize="l" fontWeight="bold">
                    Category
                </Text>

            </Flex>
            <Flex justify="flex-start" mb={7} ml={2}>
                <Flex align="center" mr={4}>
                    <Box w="12px" h="12px" bg="green.400" borderRadius="full" mr={2} />
                    <Text fontSize="sm">Incomes</Text>

                </Flex>
                <Flex align="center">
                    <Box w="12px" h="12px" bg="red.500" borderRadius="full" mr={2} />
                    <Text fontSize="sm">Expenses</Text>
                </Flex>
            </Flex>
            <Chart.Root h="60%" w= "95%" chart={chart}>

                <ReLineChart data={chart.data}>
                    {/*<CartesianGrid stroke={chart.color("border")} vertical={false} />*/}
                    <XAxis
                        axisLine={false}
                        dataKey={chart.key("day")}
                        tick={{ fontWeight: "bold" }}
                        stroke={chart.color("border")}
                    />
                    <YAxis
                        axisLine={false}
                        tickLine={false}
                        tickMargin={20}
                        // stroke={chart.color("border")}
                    />
                    <Tooltip
                        animationDuration={100}
                        cursor={false}
                        content={<Chart.Tooltip />}
                    />
                    {/*<Legend layout="horizontal" verticalAlign="top" align="left" content={<Chart.Legend />} />*/}
                    {chart.series.map((item) => (
                        <Line
                            key={item.name}
                            isAnimationActive={false}
                            dataKey={chart.key(item.name)}
                            fill={chart.color(item.color)}
                            stroke={chart.color(item.color)}
                            strokeWidth={4}
                            dot={{ r: 3}}
                        />
                    ))}
                </ReLineChart>
            </Chart.Root>
        </Box>
    )
}

export default SpendTrend