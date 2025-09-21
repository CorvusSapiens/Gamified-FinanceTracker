import React from "react";
import { Box, Flex, Text, Progress } from "@chakra-ui/react";

export type CategoryDatum = {
  title: string;
  actual: number;
  budget: number;
  color?: string;
};

type Props = {
  data?: CategoryDatum[];
  valueSuffix?: string;
};

const defaultData: CategoryDatum[] = [
  { title: "Food", actual: 250, budget: 300, color: "blue" },
  { title: "Grocery", actual: 250, budget: 300, color: "orange" },
  { title: "Rent", actual: 300, budget: 300, color: "pink" },
  { title: "Other", actual: 200, budget: 300, color: "green" },
];

const spendingCategory: React.FC<Props> = ({ data = defaultData, valueSuffix = "" }) => (
  <Box w="100%" aria-label="Spending category list">
    {data.map((d) => {
      const actual = Number.isFinite(d.actual) ? d.actual : 0;
      const budget = Number.isFinite(d.budget) && d.budget > 0 ? d.budget : 0;
      const pct = budget > 0 ? Math.min(100, (actual / budget) * 100) : 0;

      return (
        <Box key={d.title} mb={4}>
          <Flex justify="space-between" align="center" mb={2}>
            <Text fontSize="sm" fontWeight={600}>
              {d.title}
            </Text>
            <Text fontSize="sm">
              {actual}
              {valueSuffix} / {budget}
            </Text>
          </Flex>

          <Progress.Root
            value={pct}
            size="sm"
            borderRadius="md"
            aria-label={`${d.title} progress`}
          >
            <Progress.Track
            >
              <Progress.Range
                bg={d.color}
              />
            </Progress.Track>
          </Progress.Root>
        </Box>
      );
    })}
  </Box>
);

export default spendingCategory;
