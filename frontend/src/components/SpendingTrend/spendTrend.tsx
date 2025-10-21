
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
import { useCurrentLedger } from "@/service/currentLedgerContext";
import {userAPI} from "@/service/api";
import { useEffect, useState } from "react";

type SpendTrendProps = {
  color?: "white" | "grey";   
};

interface DailyData {
  day: string;
  income: number;
  expense: number;
}

const SpendTrend = ({color = "white"}:SpendTrendProps) => {
    const bgColor = color === "grey" ? "#F2F2F2" : "#FFF";

    const { currentLedgerId, isLoading: ledgerLoading } = useCurrentLedger();

    const [data, setData] = useState<DailyData[]>([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
    if (!currentLedgerId || ledgerLoading) return;

    const fetchTrend = async () => {
      setLoading(true);
      try {
        
        const [incomeRes, expenseRes] = await Promise.all([
          userAPI.getWeeklySpendingTrend(currentLedgerId),
          userAPI.getWeeklyReport(currentLedgerId),
        ]);
          
        console.log("Income response:", incomeRes);
        console.log("Expense response:", expenseRes);

        const merged = incomeRes.daily.map((incomeItem: any) => {
          const expenseItem = expenseRes.daily.find(
            (e: any) => e.day === incomeItem.day
          );
          return {
            day: incomeItem.day,
            income: incomeItem.income ?? 0,
            expense: expenseItem?.spent ?? 0,
          };
        });

        setData(merged);
      } catch (error) {
        console.error("Failed to load spend trend:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchTrend();
  }, [currentLedgerId, ledgerLoading]);

  const chart = useChart({
    data,
    series: [
      { name: "income", color: "green.400" },
      { name: "expense", color: "red.600" },
    ],
  });

  if (loading || ledgerLoading) {
    return (
      <Box p={4} bg={bgColor} borderRadius="2xl" textAlign="center">
        <Text color="gray.500">Loading trend...</Text>
      </Box>
    );
  }


    return (
        <Box 
            h="300px"
            boxShadow="none" 
            borderRadius="2xl" 
            p={4} style={{ backgroundColor: bgColor }}
        >
            <Flex justify="space-between" align="center" mb={2}>
                <Text fontSize="l" fontWeight="bold">
                    Spending Trend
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