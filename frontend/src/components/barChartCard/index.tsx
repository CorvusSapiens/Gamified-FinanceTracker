import { 
  Card, 
  Flex, 
  Heading, 
  Box,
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
  report: ReportResponse;
  color?: "white" | "grey"; 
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

const BarChartCard = ({ report, color = "white" }: BarChartCardProps) => {
  const bgColor = color === "grey" ? "#F2F2F2" : "#FFF";
  
  const formattedDate = report.reportDate 
    ? new Date(report.reportDate).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" }) 
    : ""

  const UpOrDown = report.weeklyFloat > 0 
    ? BsArrowUpSquareFill : BsArrowDownSquareFill

  const formattedPercent = (Math.abs(report.weeklyFloat) * 100).toFixed(2)

  const dailyDataWithFallback = weekDays.map(day => {
    const existing = report.daily.find(d => d.day === day);
    return existing
      ? { ...existing }                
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
      marginBottom={6}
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
            <Box display="flex" alignItems="center" mr="1" ml="4">
              <UpOrDown size={10}/>
            </Box>
            <Heading display="flex" alignItems="center" size="sm">{formattedPercent}%</Heading>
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
            <Bar
              dataKey={() => report.dailyBudget}
              shape={<RoundedBar />}
              fill="#e5e5e5"
              barSize={25}
            />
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
            <Bar
              dataKey="spent"
              shape={<RoundedBar />}
              barSize={25}
            >
              {report.daily.map((entry, index) => (
              <Cell
                key={`cell-${index}`}
                fill={entry.ratio > 1 ? highlightColor : defaultColor}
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