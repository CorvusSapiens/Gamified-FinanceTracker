import { Card, Heading } from "@chakra-ui/react";
import {
  BarChart,
  Bar,
  XAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";
import type { RectangleProps } from "recharts";

type BarChartCardProps = {
  title?: string;
};

type DataItem = {
  day: string;  
  spent: number;
  budget: number; 
  color: string;
};

const defaultColor = "#1a202c";
const highlightColor = "#f56565"

const data: DataItem[] = [
  { day: "Mon", spent: 60, budget: 100, color: defaultColor },
  { day: "Tue", spent: 90, budget: 100, color: defaultColor },
  { day: "Wed", spent: 30, budget: 100, color: defaultColor },
  { day: "Thu", spent: 80, budget: 100, color: defaultColor },
  { day: "Fri", spent: 50, budget: 100, color: defaultColor },
  { day: "Sat", spent: 100, budget: 100, color: highlightColor }, 
  { day: "Sun", spent: 85, budget: 100, color: defaultColor },
];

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

const BarChartCard = ({ title = "Expenses vs Budget" }: BarChartCardProps) => {
  return (
    <Card.Root w="100%" maxW="600px" boxShadow="md" borderRadius="2xl" p={4}>
      <Card.Header>
        <Card.Title>
          <Heading size="md">{title}</Heading>
        </Card.Title>
      </Card.Header>
      <Card.Body>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart 
          data={data} 
          margin={{ top: 20, bottom: 20 }}
          barGap={-40}   
          >
            <XAxis dataKey="day" />
            <Tooltip />
            <Bar
              dataKey="budget"
              shape={<RoundedBar />}
              fill="#e5e5e5"
              barSize={40}
            />
            <Bar
              dataKey="spent"
              shape={<RoundedBar />}
              barSize={40}
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </Card.Body>
    </Card.Root>
  );
};

export default BarChartCard;