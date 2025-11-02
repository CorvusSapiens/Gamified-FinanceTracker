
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

type TimeDimension = "week" | "month" | "year";

type SpendTrendProps = {
  color?: "white" | "grey";
  startDate?: Date;
  endDate?: Date;
  ledgerId?: number;
};

interface TrendData {
  day: string;
  income: number;
  expense: number;
}

// ================== Utility Functions ==================
const getTimeDimension = (startDate: Date, endDate: Date): TimeDimension => {
  const diffTime = endDate.getTime() - startDate.getTime();
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  
  if (diffDays > 0 && diffDays <= 7) return "week";
  if (diffDays > 7 && diffDays <= 31) return "month";
  return "year";
};

const formatDate = (date: Date): string => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
};

// Safely parse a date string (YYYY-MM-DD) without timezone issues
const parseDateString = (dateStr: string): Date | null => {
  const parts = dateStr.split('-');
  if (parts.length !== 3) return null;
  const year = parseInt(parts[0], 10);
  const month = parseInt(parts[1], 10) - 1; // Month is 0-indexed
  const day = parseInt(parts[2], 10);
  if (isNaN(year) || isNaN(month) || isNaN(day)) return null;
  return new Date(year, month, day);
};

const SpendTrend = ({color = "white", startDate, endDate, ledgerId}:SpendTrendProps) => {
    const bgColor = color === "grey" ? "#F2F2F2" : "#FFF";

    const { currentLedgerId, isLoading: ledgerLoading } = useCurrentLedger();
    const targetLedgerId = ledgerId || currentLedgerId;

    const [data, setData] = useState<TrendData[]>([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
      if (!targetLedgerId || ledgerLoading) return;

      const fetchTrend = async () => {
        setLoading(true);
        try {
          let expenseData: any[] = [];
          // If no dates provided, default to current week
          const dimension = startDate && endDate 
            ? getTimeDimension(startDate, endDate)
            : "week";

          if (dimension === "week") {
            // Week view: use custom range report to support any selected week
            if (!startDate || !endDate) return;
            
            const startStr = formatDate(startDate);
            const endStr = formatDate(endDate);

            // Get expense data from custom range report
            const expenseRes = await userAPI.getCustomRangeReport(targetLedgerId, startStr, endStr);
            expenseData = expenseRes.daily || [];

            // Get income data from transaction log
            try {
              const transactionRes = await userAPI.getTransactionLog(startStr, endStr, undefined, targetLedgerId);
              const transactions = transactionRes?.transactions || [];
              
              // Group income transactions by date
              const incomeByDate: { [key: string]: number } = {};
              transactions.forEach((t: any) => {
                if (t.amount > 0) { // Income has positive amount
                  const dateStr = t.transactionDate?.slice(0, 10) || "";
                  if (dateStr) {
                    incomeByDate[dateStr] = (incomeByDate[dateStr] || 0) + (Number(t.amount) || 0);
                  }
                }
              });

              // Map day abbreviations: JavaScript getDay() returns 0=Sunday, 1=Monday, etc.
              const jsDayToAbbrev: { [key: number]: string } = {
                0: 'Sun', 1: 'Mon', 2: 'Tue', 3: 'Wed', 
                4: 'Thu', 5: 'Fri', 6: 'Sat'
              };

              // Build a map of date string to expense data
              const dateToExpenseMap: { [key: string]: any } = {};
              expenseData.forEach((entry: any) => {
                if (entry.date) {
                  dateToExpenseMap[entry.date] = entry;
                }
              });

              // Generate chart data for each day of the week based on startDate
              const merged = Array.from({ length: 7 }, (_, i) => {
                const currentDate = new Date(startDate);
                currentDate.setDate(startDate.getDate() + i);
                const dateStr = formatDate(currentDate);
                const jsDayIndex = currentDate.getDay();
                const dayAbbrev = jsDayToAbbrev[jsDayIndex] || 'Mon';
                
                // Get expense data
                const expenseEntry = dateToExpenseMap[dateStr];
                const expense = expenseEntry ? (Number(expenseEntry.spent) || 0) : 0;
                
                // Get income data
                const income = incomeByDate[dateStr] || 0;

                return {
                  day: dayAbbrev,
                  income: income,
                  expense: expense,
                };
              });

              setData(merged);
            } catch (incomeError) {
              console.error("Failed to fetch income data:", incomeError);
              // Fallback: only show expense data
              const jsDayToAbbrev: { [key: number]: string } = {
                0: 'Sun', 1: 'Mon', 2: 'Tue', 3: 'Wed', 
                4: 'Thu', 5: 'Fri', 6: 'Sat'
              };

              const dateToExpenseMap: { [key: string]: any } = {};
              expenseData.forEach((entry: any) => {
                if (entry.date) {
                  dateToExpenseMap[entry.date] = entry;
                }
              });

              const merged = Array.from({ length: 7 }, (_, i) => {
                const currentDate = new Date(startDate);
                currentDate.setDate(startDate.getDate() + i);
                const dateStr = formatDate(currentDate);
                const jsDayIndex = currentDate.getDay();
                const dayAbbrev = jsDayToAbbrev[jsDayIndex] || 'Mon';
                
                const expenseEntry = dateToExpenseMap[dateStr];
                const expense = expenseEntry ? (Number(expenseEntry.spent) || 0) : 0;

                return {
                  day: dayAbbrev,
                  income: 0,
                  expense: expense,
                };
              });

              setData(merged);
            }
          } else if (dimension === "month") {
            // Month view: group by weeks (7 days per group), show as w1, w2, w3, etc.
            if (!startDate || !endDate) return;

            const startStr = formatDate(startDate);
            const endStr = formatDate(endDate);

            // Get expense data from custom range report
            const expenseRes = await userAPI.getCustomRangeReport(targetLedgerId, startStr, endStr);
            expenseData = expenseRes.daily || [];

            // Get income data from transaction log
            try {
              const transactionRes = await userAPI.getTransactionLog(startStr, endStr, undefined, targetLedgerId);
              const transactions = transactionRes?.transactions || [];
              
              // Group income transactions by date
              const incomeByDate: { [key: string]: number } = {};
              transactions.forEach((t: any) => {
                if (t.amount > 0) { // Income has positive amount
                  const dateStr = t.transactionDate?.slice(0, 10) || "";
                  if (dateStr) {
                    incomeByDate[dateStr] = (incomeByDate[dateStr] || 0) + (Number(t.amount) || 0);
                  }
                }
              });

              // Merge expense and income data by date
              const dailyDataMap: { [key: number]: { income: number; expense: number } } = {};
              
              // Process expense data from CustomPeriodReportDTO (has 'date' field, not 'day')
              expenseData.forEach((expenseItem: any) => {
                if (expenseItem.date) {
                  // Parse date to get day of month (avoid timezone issues)
                  const date = parseDateString(expenseItem.date);
                  if (date) {
                    const dayNum = date.getDate();
                    if (dayNum && !isNaN(dayNum)) {
                      if (!dailyDataMap[dayNum]) {
                        dailyDataMap[dayNum] = { income: 0, expense: 0 };
                      }
                      dailyDataMap[dayNum].expense = Number(expenseItem.spent) || 0;
                    }
                  }
                }
              });

              // Process income data
              const daysInMonth = new Date(startDate.getFullYear(), startDate.getMonth() + 1, 0).getDate();
              for (let i = 1; i <= daysInMonth; i++) {
                if (!dailyDataMap[i]) {
                  dailyDataMap[i] = { income: 0, expense: 0 };
                }
                const date = new Date(startDate.getFullYear(), startDate.getMonth(), i);
                const dateStr = formatDate(date);
                dailyDataMap[i].income = incomeByDate[dateStr] || 0;
              }

              // Group days into weeks (7 days per group)
              const numWeeks = Math.ceil(daysInMonth / 7);
              const weeklyData: TrendData[] = [];
              
              for (let weekIndex = 0; weekIndex < numWeeks; weekIndex++) {
                const weekStartDay = weekIndex * 7;
                const weekEndDay = Math.min((weekIndex) * 7, daysInMonth);
                
                // Sum up income and expense for this week
                let weekIncome = 0;
                let weekExpense = 0;
                
                for (let day = weekStartDay; day <= weekEndDay; day++) {
                  if (dailyDataMap[day]) {
                    weekIncome += dailyDataMap[day].income;
                    weekExpense += dailyDataMap[day].expense;
                  }
                }
                
                weeklyData.push({
                  day: `w${weekIndex}`,
                  income: weekIncome,
                  expense: weekExpense,
                });
              }
              
              setData(weeklyData);
            } catch (incomeError) {
              console.error("Failed to fetch income data:", incomeError);
              // Fallback: only show expense data grouped by weeks
              const daysInMonth = new Date(startDate.getFullYear(), startDate.getMonth() + 1, 0).getDate();
              const expenseMap: { [key: number]: number } = {};
              
              expenseData.forEach((item: any) => {
                if (item.date) {
                  // Parse date to get day of month (avoid timezone issues)
                  const date = parseDateString(item.date);
                  if (date) {
                    const dayNum = date.getDate();
                    if (dayNum && !isNaN(dayNum)) {
                      expenseMap[dayNum] = Number(item.spent) || 0;
                    }
                  }
                }
              });

              // Group expense data into weeks
              const numWeeks = Math.ceil(daysInMonth / 7);
              const weeklyData: TrendData[] = [];
              
              for (let weekIndex = 0; weekIndex < numWeeks; weekIndex++) {
                const weekStartDay = weekIndex * 7;
                const weekEndDay = Math.min((weekIndex) * 7, daysInMonth);
                
                let weekExpense = 0;
                for (let day = weekStartDay; day <= weekEndDay; day++) {
                  weekExpense += expenseMap[day] || 0;
                }
                
                weeklyData.push({
                  day: `w${weekIndex}`,
                  income: 0,
                  expense: weekExpense,
                });
              }
              
              setData(weeklyData);
            }
          } else {
            // Year view: use yearly report for expense and aggregate transactions by month for income
            if (!startDate) return;

            const year = startDate.getFullYear();
            
            // Get expense data from yearly report
            const expenseRes = await userAPI.getYearlyReport(targetLedgerId, year);
            const monthlyExpenseData = expenseRes.monthly || [];

            // Get income data from transaction log for the entire year
            const yearStartStr = `${year}-01-01`;
            const yearEndStr = `${year}-12-31`;
            
            try {
              const transactionRes = await userAPI.getTransactionLog(yearStartStr, yearEndStr, undefined, targetLedgerId);
              const transactions = transactionRes?.transactions || [];
              
              // Group income transactions by month
              const incomeByMonth: { [key: number]: number } = {};
              transactions.forEach((t: any) => {
                if (t.amount > 0) { // Income has positive amount
                  const dateStr = t.transactionDate?.slice(0, 10) || "";
                  if (dateStr) {
                    const month = parseInt(dateStr.slice(5, 7), 10);
                    incomeByMonth[month] = (incomeByMonth[month] || 0) + (Number(t.amount) || 0);
                  }
                }
              });

              // Merge expense and income data by month, display as 1, 2, 3...12
              const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
              const merged = monthNames.map((monthName, index) => {
                const monthNum = index + 1;
                const expenseItem = monthlyExpenseData.find((e: any) => e.month === monthName);
                
                return {
                  day: monthNum.toString(),
                  income: incomeByMonth[monthNum] || 0,
                  expense: Number(expenseItem?.spent) || 0,
                };
              });

              setData(merged);
            } catch (incomeError) {
              console.error("Failed to fetch income data:", incomeError);
              // Fallback: only show expense data
              const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
              const merged = monthNames.map((monthName, index) => {
                const monthNum = index + 1;
                const expenseItem = monthlyExpenseData.find((e: any) => e.month === monthName);
                return {
                  day: monthNum.toString(),
                  income: 0,
                  expense: Number(expenseItem?.spent) || 0,
                };
              });
              setData(merged);
            }
          }
        } catch (error) {
          console.error("Failed to load spend trend:", error);
          setData([]);
        } finally {
          setLoading(false);
        }
      };

      fetchTrend();
    }, [targetLedgerId, ledgerLoading, startDate, endDate]);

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