import React from "react";
import { Box, Flex, Text, Progress } from "@chakra-ui/react";

export interface SpendingData {
  category: string;
  totalAmount: number;
}

type Props = {
  data?: SpendingData[];
  valueSuffix?: string;
  colors?: string[]; 
};

const defaultColors = [ 
      "#4C6FFF", // Blue
      "#FF7A00", // Orange
      "#FF4C4C", // Red
      "#2DD4BF", // Teal
      "#A855F7", // Purple
      "#EAB308", // Yellow
      "#22C55E", // Green
      "#EC4899", // Pink
      "#3B82F6", // Light Blue
      "#F97316", // Deep Orange
      "#14B8A6", // Aqua
      "#8B5CF6", // Violet
      "#F59E0B", // Amber
      "#10B981", // Emerald
      "#F43F5E", // Rose
      "#6366F1", // Indigo
];

const SpendingCategory: React.FC<Props> = ({ data = [], valueSuffix = "", colors = defaultColors }) => {

  const totalSpent = data.reduce((sum, d) => sum + d.totalAmount, 0);

  return (
    <Box w="100%" aria-label="Spending category list" mt={4}>
      {data.map((d, i) => {
        const pct = (d.totalAmount / totalSpent) * 100;
        const color = colors[i % colors.length];

        return (
          <Box key={d.category} mb={4}>
            <Flex justify="space-between" align="center" mb={2}>
              <Text fontSize="sm" fontWeight={600}>
                {d.category}
              </Text>
              <Text fontSize="sm">
                {d.totalAmount.toFixed(2)}{valueSuffix} / {totalSpent.toFixed(2)}
              </Text>
            </Flex>

            <Progress.Root value={pct} size="sm" borderRadius="md">
              <Progress.Track>
                <Progress.Range bg={color} />
              </Progress.Track>
            </Progress.Root>
          </Box>
        );
      })}
    </Box>
  );
};

export default SpendingCategory;
