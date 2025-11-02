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
type TimeDimension = "week" | "month" | "year";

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
  daily: Array<{
    date: string;
    period: string;
    spent: number;
    ratio: number;
  }>;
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
const formatDate = (date: Date): string => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
};

const getTimeDimension = (startDate: Date, endDate: Date): TimeDimension => {
  const diffTime = endDate.getTime() - startDate.getTime();
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  
  if (diffDays > 0 && diffDays <= 7) return "week";
  if (diffDays > 7 && diffDays <= 31) return "month";
  return "year";
};

const formatDateRange = (startDate: Date, endDate: Date, dimension: TimeDimension): string => {  
  switch (dimension) {
    case "week":
      return `${startDate.toLocaleDateString("en-GB", { day: "numeric", month: "short" })} - ${endDate.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}`;
    case "month":
      return startDate.toLocaleDateString("en-GB", { month: "long", year: "numeric" });
    case "year":
      return startDate.getFullYear().toString();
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
const monthNumbers = ["1","2","3","4","5","6","7","8","9","10","11","12"];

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
        
        switch (dimension) {
          case "week":
            // Use custom range report for week view to support any selected week
            const weekStartStr = formatDate(startDate);
            const weekEndStr = formatDate(endDate);
            data = await userAPI.getCustomRangeReport(targetLedgerId, weekStartStr, weekEndStr);
            break;
          case "month":
            data = await userAPI.getMonthlyReport(targetLedgerId, startDate.getFullYear(), startDate.getMonth() + 1);
            break;
          case "year":
            data = await userAPI.getYearlyReport(targetLedgerId, startDate.getFullYear());
            break;
          default:
            throw new Error("Invalid time dimension");
        }
        
        console.log("Fetched report data:", data);
        console.log("Time dimension:", dimension);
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
  const getBudgetAndFloat = (report: ReportData): { budget: number; float: number } => {
    if ('dailyBudget' in report) {
      const budgetValue = report.dailyBudget;
      if ('weeklyFloat' in report) {
        return { budget: budgetValue, float: report.weeklyFloat };
      } else if ('monthlyFloat' in report) {
        return { budget: budgetValue, float: report.monthlyFloat };
      } else if ('customFloat' in report) {
        return { budget: budgetValue, float: report.customFloat };
      }
      return { budget: budgetValue, float: 0 };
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
        // Week view (<=7 days): handle CustomPeriodReportDTO from getCustomRangeReport
        if (!startDate) return [];
        
        // Map day abbreviations: JavaScript getDay() returns 0=Sunday, 1=Monday, etc.
        const jsDayToAbbrev: { [key: number]: string } = {
          0: 'Sun', 1: 'Mon', 2: 'Tue', 3: 'Wed', 
          4: 'Thu', 5: 'Fri', 6: 'Sat'
        };
        
        // Build a map of date string to entry data
        const dateToEntryMap: { [key: string]: any } = {};
        dailyData.forEach((entry: any) => {
          if (entry.date) {
            dateToEntryMap[entry.date] = entry;
          }
        });
        
        // Generate chart data for each day of the week based on startDate
        return Array.from({ length: 7 }, (_, i) => {
          const currentDate = new Date(startDate);
          currentDate.setDate(startDate.getDate() + i);
          const dateStr = formatDate(currentDate);
          const jsDayIndex = currentDate.getDay();
          const dayAbbrev = jsDayToAbbrev[jsDayIndex] || 'Mon';
          
          // Find corresponding entry by date string
          const entry = dateToEntryMap[dateStr];
          if (entry) {
            return { ...entry, day: dayAbbrev };
          }
          
          return { day: dayAbbrev, spent: 0, ratio: 0 };
        });
      } else if (timeDimension === "month") {
        // Month view: group by weeks (7 days per group), show as w1, w2, w3, etc.
        if (!startDate) return [];
        
        const daysInMonth = new Date(startDate.getFullYear(), startDate.getMonth() + 1, 0).getDate();
        const weeklyBudget = budget * 7; // Weekly budget (dailyBudget * 7)
        const numWeeks = Math.ceil(daysInMonth / 7);
        
        // Group days into weeks
        return Array.from({ length: numWeeks }, (_, weekIndex) => {
          const weekStartDay = weekIndex * 7 + 1;
          const weekEndDay = Math.min((weekIndex + 1) * 7, daysInMonth);
          
          // Sum up spent for this week
          let weekSpent = 0;
          for (let day = weekStartDay; day <= weekEndDay; day++) {
            // Backend returns day as string, so we need to convert and compare
            const dailyEntry = dailyData.find(d => {
              if (!('day' in d)) return false;
              const dayValue = d.day;
              // Handle both string and number types
              const dayNum = typeof dayValue === 'number' ? dayValue : parseInt(dayValue, 10);
              return !isNaN(dayNum) && dayNum === day;
            });
            if (dailyEntry) {
              weekSpent += Number(dailyEntry.spent) || 0;
            }
          }
          
          // Calculate ratio based on weekly budget
          const ratio = weeklyBudget > 0 ? weekSpent / weeklyBudget : 0;
          
          return {
            day: `w${weekIndex + 1}`,
            spent: weekSpent,
            ratio: ratio
          };
        });
      }
    }
    
    if ('monthly' in report) {
      // Year view: show months (1, 2, 3, ..., 12)
      return monthNumbers.map((monthNum, index) => {
        const monthNames = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
        const monthName = monthNames[index];
        const existing = report.monthly.find(m => m.month === monthName);
        return existing ? { ...existing, day: monthNum } : { day: monthNum, spent: 0, ratio: 0 };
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