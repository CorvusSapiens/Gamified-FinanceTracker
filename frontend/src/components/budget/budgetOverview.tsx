

import { PieChart, Pie, Cell } from "recharts";
import { Flex, Box, Heading, Text, Input, Button, Stack } from "@chakra-ui/react";
import { useEffect, useState } from "react";
import { BiPencil } from "react-icons/bi";
import { Popover, Portal } from "@chakra-ui/react";

interface OverviewCardProps {
  spent: number;
  left: number;
  monthly: number;
  daily: number;
  percentUsed: number;
  categories: string[];
  note: string;
  onSave: (newMonthly: number) => void;
  color?: "white" | "grey";
}

const COLORS = ["#FF5F00", "#EBEBEB"];

export default function OverviewCard({
  spent,
  left,
  monthly,
  daily,
  percentUsed,
  categories,
  note,
  onSave,
  color = "white",
}: OverviewCardProps) {
  const [open, setOpen] = useState(false);
  const [tempMonthly, setTempMonthly] = useState(monthly);
  // const [spentValue, setSpentValue] = useState(0);
  // const [leftValue, setLeftValue] = useState(0);
  // const [valueData, setValueData] = useState([{name: "spent", value:0}, {name: "left", value: 0}]);

  // useEffect(()=>{
  //   setValueData([{name: "spent", value: spent}, {name: "left", value: left}]);
  // }, [spent, left])

  const valueData = [
    { name: "spent", value: spent },
    { name: "left", value: left }
  ];

  const handleSave = () => {
    onSave(tempMonthly);
    setOpen(false);
  };

  const bgColor = color === "grey" ? "#F2F2F2" : "#FFF";

  return (
    <Flex gap={6} wrap="wrap" align="center" borderRadius="2xl" p={4} bg={bgColor}>

      <Flex direction="column" flex="1" minW="260px" maxW="320px">
        <Heading size="sm" color="gray.700" mb={2} ml={2}>
          Overview
        </Heading>

        <Box position="relative" w="300px" h="200px">
          <PieChart width={300} height={200}>
            <Pie
              data={valueData}
              dataKey="value"
              startAngle={210}
              endAngle={-30}
              innerRadius={80}
              outerRadius={100}
              paddingAngle={3}
              cornerRadius={4}
              stroke="none"
            >
              <Cell fill={COLORS[0]} />
              <Cell fill={COLORS[1]} />
            </Pie>
          </PieChart>

          <Flex position="absolute" top="80px" w="full" justify="center" gap={4}>
            <Box textAlign="right">
              <Text fontSize="xs" color="gray.500">spent</Text>
              <Text fontSize="xl" fontWeight="bold">${spent}</Text>
            </Box>
            <Box textAlign="left">
              <Text fontSize="xs" color="gray.500">left</Text>
              <Text fontSize="xl" fontWeight="bold" color="green.600">${left}</Text>
            </Box>
          </Flex>
        </Box>
      </Flex>


      <Flex flex="1" minW="200px" direction="column" justify="center" pl={8}>
        <div className="flex items-center gap-2 mb-2">
          <h2 className="!text-l !font-bold">Each Month</h2>


          <Popover.Root open={open} onOpenChange={(e) => setOpen(e.open)}>
            <Popover.Trigger asChild>
              <button
                onMouseDown={(e) => e.preventDefault()}
                className="text-gray-400 hover:text-gray-600"
                aria-label="Edit monthly budget"
                title="Edit monthly budget"
              >
                <BiPencil className="w-4 h-4" size={20} />
              </button>
            </Popover.Trigger>

            <Portal>
              <Popover.Positioner>
                <Popover.Content>
                  <Popover.Arrow />
                  <Popover.Body>
                    <Stack gap="4">
                      <Box>
                        <Text fontSize="sm" mb={1}>Set Monthly Budget</Text>
                        <Input
                          type="number"
                          value={tempMonthly}
                          onChange={(e) => setTempMonthly(Number(e.target.value))}
                        />
                      </Box>
                      <Button size="sm" colorScheme="blue" onClick={handleSave}>
                        Save
                      </Button>
                    </Stack>
                  </Popover.Body>
                  <Popover.CloseTrigger />
                </Popover.Content>
              </Popover.Positioner>
            </Portal>
          </Popover.Root>
        </div>

        <Flex direction="column" gap={2} mb={2} mt={1}>
          <Flex align="baseline" gap={2}>
            <Text fontSize="2xl" fontWeight="bold" color="blue.500">
              ${monthly}
            </Text>
            <Text color="gray.400">~ ${daily} each day</Text>
          </Flex>

          <Text color="gray.600" fontSize="sm">
            You’ve used {percentUsed}% of your budget. {note}
          </Text>

          <Text color="gray.400" fontSize="xs">
            Top spending categories: {categories.join(", ")}
          </Text>
        </Flex>
      </Flex>
    </Flex>
  );
}
