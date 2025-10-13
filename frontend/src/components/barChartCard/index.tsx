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
type DailyExpense = {
    date: string;
    day: string;
    spent: number;
    ratio: number;
};

type ReportResponse = {
  reportDate: string;
  weeklyFloat: number;
  dailyBudget: number;
  daily: DailyExpense[];
}

type BarChartCardProps = {
  report?: ReportResponse;
  color?: "white" | "grey";
  ledgerId?: number; 
};

// ================== Custom Bar ==================
const defaultColor = "#1a202c";
const highlightColor = "#f56565"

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

const BarChartCard = ({ report: propReport, color = "white", ledgerId }: BarChartCardProps) => {
  const { currentLedgerId } = useCurrentLedger();
  const [report, setReport] = useState<ReportResponse | null>(propReport || null);
  const [isLoading, setIsLoading] = useState(!propReport);
  const [error, setError] = useState<string | null>(null);

  const targetLedgerId = ledgerId || currentLedgerId;

  useEffect(() => {
    const fetchReport = async () => {
      if (propReport) return; // 如果传入了 report，不需要获取
      if (!targetLedgerId) return;

      try {
        setIsLoading(true);
        setError(null);
        const data = await userAPI.getWeeklyReport(targetLedgerId);
        setReport(data);
      } catch (err) {
        console.error("Failed to fetch weekly report:", err);
        setError("Failed to load report data");
      } finally {
        setIsLoading(false);
      }
    };

    fetchReport();
  }, [targetLedgerId, propReport]);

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
  
  const formattedDate = report.reportDate 
    ? new Date(report.reportDate).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" }) 
    : ""

  const showWeeklyFloat = report.dailyBudget > 0;

  const UpOrDown = showWeeklyFloat 
    ? (report.weeklyFloat > 0 ? BsArrowUpSquareFill : BsArrowDownSquareFill)
    : null;

  const formattedPercent = showWeeklyFloat 
    ? (Math.abs(report.weeklyFloat) * 100).toFixed(2) 
    : "";

  const dailyDataWithFallback = weekDays.map(day => {
    // Map component day names to API day names
    const dayMapping: { [key: string]: string } = {
      'Mon': 'MON',
      'Tue': 'TUE', 
      'Wed': 'WED',
      'Thu': 'THU',
      'Fri': 'FRI',
      'Sat': 'SAT',
      'Sun': 'SUN'
    };
    
    const apiDayName = dayMapping[day];
    const existing = report.daily.find(d => d.day === apiDayName);
    return existing
      ? { ...existing, day } // Use component day name for display
      : { day, spent: 0, ratio: 0 }; 
  });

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
              <Heading size="md">Overview</Heading>
            </Card.Title>
            <Heading size="md">$ {report.dailyBudget}</Heading>
            {UpOrDown && (
              <Box display="flex" alignItems="center" mr="1" ml="4">
                {React.createElement(UpOrDown, { size: 10 })}
              </Box>
            )}
            {showWeeklyFloat && (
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
          data={dailyDataWithFallback} 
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
            {report.dailyBudget > 0 && (
              <Bar
                dataKey={() => report.dailyBudget}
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
              {dailyDataWithFallback.map((entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={report.dailyBudget > 0 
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

export default BarChartCard;