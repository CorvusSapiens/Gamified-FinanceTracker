import { 
  Card, 
  Flex, 
  Heading, 
  Box,
  Spinner,
} from "@chakra-ui/react";
import {
  BarChart,
  Bar,
  ResponsiveContainer,
  Cell,
  XAxis
} from "recharts";
import type { RectangleProps } from "recharts";
import { BsArrowUpSquareFill, BsArrowDownSquareFill } from "react-icons/bs";
import React, { useEffect, useState } from "react";
import { userAPI } from "@/service/api";
import { useCurrentLedger } from "@/service/currentLedgerContext";

// ================== type definitions ==================
type TimeDimension = "week" | "month" | "year" | "custom";

type BaseExpense = {
  date: string;
  spent: number;
  ratio: number;
};

type WeeklyExpense = BaseExpense & {
  day: string;
};

type MonthlyExpense = BaseExpense & {
  day: number; // day of month
};

type YearlyExpense = BaseExpense & {
  month: string; // month name
};

type CustomExpense = BaseExpense & {
  period: string; // formatted period
};

type WeeklyReport = {
  reportDate: string;
  weeklyFloat: number;
  dailyBudget: number;
  daily: WeeklyExpense[];
};

type MonthlyReport = {
  reportDate: string;
  monthlyFloat: number;
  dailyBudget: number;
  daily: MonthlyExpense[];
};

type YearlyReport = {
  reportDate: string;
  yearlyFloat: number;
  monthlyBudget: number;
  monthly: YearlyExpense[];
};

type CustomReport = {
  reportDate: string;
  customFloat: number;
  dailyBudget: number;
  daily: CustomExpense[];
};

type ReportData = WeeklyReport | MonthlyReport | YearlyReport | CustomReport;

type EnhancedBarChartCardProps = {
  report?: ReportData;
  color?: "white" | "grey";
  ledgerId?: number;
  startDate?: Date;
  endDate?: Date;
};

// ================== Utility Functions ==================
const getTimeDimension = (startDate: Date, endDate: Date): TimeDimension => {
  const diffTime = endDate.getTime() - startDate.getTime();
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  const diffYears = endDate.getFullYear() - startDate.getFullYear();
  
  // Check if it's a single month (same year and month)
  const isSingleMonth = startDate.getFullYear() === endDate.getFullYear() && 
                       startDate.getMonth() === endDate.getMonth();
  
  if (diffDays <= 7) return "week";
  if (isSingleMonth) return "week"; // Single month displays as weekly periods
  if (diffDays <= 31) return "month";
  if (diffYears < 1) return "year";
  return "custom";
};

const formatDateRange = (startDate: Date, endDate: Date, dimension: TimeDimension): string => {
  // Check if it's a single month displayed as weekly periods
  const isSingleMonth = startDate.getFullYear() === endDate.getFullYear() && 
                       startDate.getMonth() === endDate.getMonth();
  
  switch (dimension) {
    case "week":
      if (isSingleMonth) {
        // Single month displayed as weekly periods
        return `${startDate.toLocaleDateString("en-GB", { month: "long", year: "numeric" })} (Weekly View)`;
      } else {
        return `${startDate.toLocaleDateString("en-GB", { day: "numeric", month: "short" })} - ${endDate.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}`;
      }
    case "month":
      return startDate.toLocaleDateString("en-GB", { month: "long", year: "numeric" });
    case "year":
      return startDate.getFullYear().toString();
    case "custom":
      return `${startDate.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })} - ${endDate.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}`;
    default:
      return "";
  }
};

// ================== Custom Bar ==================
const defaultColor = "#3a8760ff";
const highlightColor = "#f56565";

const RoundedBar = (props: RectangleProps) => {
  const { x, y, width = 0, height, fill } = props;
  const radius = width / 2;
  return (
    <rect
      x={x}
      y={y}
      width={width}
      height={height}
      rx={radius}
      ry={radius}
      fill={fill}
    />
  );
};

// ================== Component ==================
const weekDays = ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"];
const monthNames = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];

const EnhancedBarChartCard = ({ 
  report: propReport, 
  color = "white", 
  ledgerId, 
  startDate, 
  endDate 
}: EnhancedBarChartCardProps) => {
  const { currentLedgerId } = useCurrentLedger();
  const [report, setReport] = useState<ReportData | null>(propReport || null);
  const [isLoading, setIsLoading] = useState(!propReport);
  const [error, setError] = useState<string | null>(null);
  const [timeDimension, setTimeDimension] = useState<TimeDimension>("week");

  const targetLedgerId = ledgerId || currentLedgerId;

  // Determine time dimension based on date range
  useEffect(() => {
    if (startDate && endDate) {
      const dimension = getTimeDimension(startDate, endDate);
      setTimeDimension(dimension);
    }
  }, [startDate, endDate]);

  useEffect(() => {
    const fetchReport = async () => {
      if (propReport) return;
      if (!targetLedgerId) return;
      if (!startDate || !endDate) return;

      try {
        setIsLoading(true);
        setError(null);
        
        let data: ReportData;
        const dimension = getTimeDimension(startDate, endDate);
        
        // Check if it's a single month that should use monthly API but display as weekly
        const isSingleMonth = startDate.getFullYear() === endDate.getFullYear() && 
                             startDate.getMonth() === endDate.getMonth();
        
        switch (dimension) {
          case "week":
            if (isSingleMonth) {
              // Single month: use monthly API but display as weekly periods
              data = await userAPI.getMonthlyReport(targetLedgerId, startDate.getFullYear(), startDate.getMonth() + 1);
            } else {
              // Regular week: use weekly API
              data = await userAPI.getWeeklyReport(targetLedgerId);
            }
            break;
          case "month":
            data = await userAPI.getMonthlyReport(targetLedgerId, startDate.getFullYear(), startDate.getMonth() + 1);
            break;
          case "year":
            data = await userAPI.getYearlyReport(targetLedgerId, startDate.getFullYear());
            break;
          case "custom":
            const startDateStr = startDate.toISOString().split('T')[0];
            const endDateStr = endDate.toISOString().split('T')[0];
            data = await userAPI.getCustomRangeReport(targetLedgerId, startDateStr, endDateStr);
            break;
          default:
            throw new Error("Invalid time dimension");
        }
        
        console.log("Fetched report data:", data);
        console.log("Time dimension:", dimension);
        console.log("Is single month:", isSingleMonth);
        setReport(data);
      } catch (err) {
        console.error("Failed to fetch report:", err);
        setError("Failed to load report data");
      } finally {
        setIsLoading(false);
      }
    };

    fetchReport();
  }, [targetLedgerId, propReport, startDate, endDate]);

  if (isLoading) {
    return (
      <Card.Root 
        w="100%" 
        height="300px"
        boxShadow="none" 
        border="none" 
        borderRadius="2xl" 
        p={4} 
        marginBottom={0}
        style={{ backgroundColor: color === "grey" ? "#F2F2F2" : "#FFF" }}
      >
        <Flex direction="column" align="center" justify="center" height="100%">
          <Spinner size="lg" />
        </Flex>
      </Card.Root>
    );
  }

  if (error || !report) {
    return (
      <Card.Root 
        w="100%" 
        height="300px"
        boxShadow="none" 
        border="none" 
        borderRadius="2xl" 
        p={4} 
        marginBottom={0}
        style={{ backgroundColor: color === "grey" ? "#F2F2F2" : "#FFF" }}
      >
        <Flex direction="column" align="center" justify="center" height="100%">
          <Heading size="md" color="red.500">{error || "No data available"}</Heading>
        </Flex>
      </Card.Root>
    );
  }

  const bgColor = color === "grey" ? "#F2F2F2" : "#FFF";
  
  const formattedDate = startDate && endDate 
    ? formatDateRange(startDate, endDate, timeDimension)
    : report.reportDate 
      ? new Date(report.reportDate).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" }) 
      : "";

  // Extract budget and float values based on report type
  const getBudgetAndFloat = (report: ReportData) => {
    if ('dailyBudget' in report) {
      return { budget: report.dailyBudget, float: 'weeklyFloat' in report ? report.weeklyFloat : 'monthlyFloat' in report ? report.monthlyFloat : 'customFloat' in report ? report.customFloat : 0 };
    }
    if ('monthlyBudget' in report) {
      return { budget: report.monthlyBudget, float: report.yearlyFloat };
    }
    return { budget: 0, float: 0 };
  };

  const { budget, float } = getBudgetAndFloat(report);
  const showFloat = budget > 0;
  const UpOrDown = showFloat ? (float > 0 ? BsArrowUpSquareFill : BsArrowDownSquareFill) : null;
  const formattedPercent = showFloat ? (Math.abs(float) * 100).toFixed(2) : "";

  // Prepare chart data based on time dimension
  const prepareChartData = () => {
    if (!report) return [];

    if ('daily' in report) {
      const dailyData = report.daily;
      
      if (timeDimension === "week") {
        // Check if it's a single month displayed as weekly periods
        const isSingleMonth = startDate && endDate && 
          startDate.getFullYear() === endDate.getFullYear() && 
          startDate.getMonth() === endDate.getMonth();
        
        if (isSingleMonth) {
          // Single month: group data by 7-day periods
          const daysInMonth = new Date(startDate.getFullYear(), startDate.getMonth() + 1, 0).getDate();
          const weeksInMonth = Math.ceil(daysInMonth / 7);
          
          console.log("Processing single month data:", {
            daysInMonth,
            weeksInMonth,
            dailyData: dailyData.slice(0, 5) // Show first 5 items for debugging
          });
          
          return Array.from({ length: weeksInMonth }, (_, weekIndex) => {
            const weekStart = weekIndex * 7 + 1;
            const weekEnd = Math.min(weekStart + 6, daysInMonth);
            
            // Calculate total spent for this week
            let weekSpent = 0;
            for (let day = weekStart; day <= weekEnd; day++) {
              const existing = dailyData.find(d => 'day' in d && d.day === day.toString());
              if (existing) {
                weekSpent += existing.spent || 0;
              }
            }
            
            // Calculate ratio based on weekly budget (daily budget * 7)
            const weeklyBudget = budget * 7;
            const ratio = weeklyBudget > 0 ? weekSpent / weeklyBudget : 0;
            
            return {
              day: `Week ${weekIndex + 1}`,
              spent: weekSpent,
              ratio: ratio
            };
          });
        } else {
          // Regular weekly view - show days of week
          return weekDays.map(day => {
            const dayMapping: { [key: string]: string } = {
              'Mon': 'MON', 'Tue': 'TUE', 'Wed': 'WED', 'Thu': 'THU',
              'Fri': 'FRI', 'Sat': 'SAT', 'Sun': 'SUN'
            };
            const apiDayName = dayMapping[day];
            const existing = dailyData.find(d => 'day' in d && d.day === apiDayName);
            return existing ? { ...existing, day } : { day, spent: 0, ratio: 0 };
          });
        }
      } else if (timeDimension === "month") {
        // Monthly view - show days of month
        const daysInMonth = new Date(startDate!.getFullYear(), startDate!.getMonth() + 1, 0).getDate();
        return Array.from({ length: daysInMonth }, (_, i) => {
          const day = i + 1;
          const existing = dailyData.find(d => 'day' in d && d.day === day);
          return existing ? { ...existing, day: day.toString() } : { day: day.toString(), spent: 0, ratio: 0 };
        });
      } else {
        // Custom view - show periods
        return dailyData.map(d => ({ 
          ...d, 
          day: 'period' in d ? d.period : d.date 
        }));
      }
    }
    
    if ('monthly' in report) {
      // Yearly view - show months
      return monthNames.map(month => {
        const existing = report.monthly.find(m => m.month === month);
        return existing ? { ...existing, day: month } : { day: month, spent: 0, ratio: 0 };
      });
    }

    return [];
  };

  const chartData = prepareChartData();

  return (
    <Card.Root 
      w="100%" 
      height="300px"
      boxShadow="none" 
      border="none" 
      borderRadius="2xl" 
      p={4} 
      marginBottom={0}
      style={{ backgroundColor: bgColor }}
    >
      <Card.Header>
        <Flex direction="column"> 
          {/* First Row */}
          <Flex>
            <Card.Title flex="1">
              Overview
            </Card.Title>
            {showFloat && (
              <Heading size="sm">${budget}</Heading>
            )}
            {UpOrDown && (
              <Box display="flex" alignItems="center" mr="1" ml="4">
                {React.createElement(UpOrDown, { size: 10 })}
              </Box>
            )}
            {showFloat && (
              <Heading display="flex" alignItems="center" size="sm">{formattedPercent}%</Heading>
            )}
          </Flex>

          {/* Second Row */}
          <Heading color="gray" size="md">{formattedDate}</Heading>
        </Flex>
      </Card.Header>
      <Card.Body py={0} px={6}>
        <ResponsiveContainer width="100%" height={200}>
          <BarChart 
            data={chartData} 
            barCategoryGap="20%"
            margin={{ top: 10, bottom: 20 }}
            barGap={-25} 
          >
            <XAxis 
              dataKey="day" 
              tick={{
                fill: "var(--Grey, #979797)",
                fontFamily: "Readex Pro",
                fontSize: 12,
                fontStyle: "normal",
                fontWeight: 400,
              }}
              axisLine={false}
              tickLine={false}
            /> 
            {budget > 0 && (
              <Bar
                dataKey={() => budget}
                shape={<RoundedBar />}
                fill="#e5e5e5"
                barSize={25}
              />
            )}
            <Bar
              dataKey="spent"
              shape={<RoundedBar />}
              barSize={25}
            >
              {chartData.map((entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={budget > 0 
                    ? entry.ratio > 1 ? highlightColor : defaultColor
                    : defaultColor
                  }
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </Card.Body>
    </Card.Root>
  );
};

export default EnhancedBarChartCard;
