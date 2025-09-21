import { Box, Text, Stack, Flex, IconButton,Progress } from "@chakra-ui/react";
import { FaUtensils, FaTruck, FaDumbbell } from "react-icons/fa";
import { BiPencil } from "react-icons/bi";


const data = [
  { category: "Food", budget: 500, spent: 250.67, icon: <FaUtensils /> },
  { category: "Delivery", budget: 100, spent: 99, icon: <FaTruck /> },
  { category: "Gym", budget: 100, spent: 20, icon: <FaDumbbell /> },
];


function getBarColor(ratio: number) {
  if (ratio < 0.5) return "green.500";
  if (ratio >= 0.8) return "red.500";
  return "orange.400";
}

export default function BudgetCard() {
  return (
    <Stack >
      {data.map((item, i) => {
        const ratio = item.spent / item.budget;
        const percent = Math.min(ratio * 100, 100);
        const barColor = getBarColor(ratio);

        return (
          <Box
            key={i}
            bg="white"
            p={5}
            rounded="xl"
            shadow="sm"
            borderWidth="1px"
            mb="5"
          >
            <Flex justify="space-between" align="center" >
              <Flex align="center" gap={2}>
                {item.icon}
                <Text fontWeight="bold">{item.category}</Text>
                <button className="text-gray-400 hover:text-gray-600">
                    <BiPencil className="w-4 h-4" size={20} />
                </button>
              </Flex>
              <Text fontWeight="semibold" color="gray.700">
                Spent ${item.spent}
              </Text>
            </Flex>

            <Text fontSize="sm" color="gray.500" mb={2}>
              Each Month: ${item.budget}
            </Text>

            <Progress.Root
              value={percent}
              className="w-full rounded-full bg-gray-200"
            >
              <Progress.Track className="bg-gray-200" h="15px" borderRadius="full">
                <Progress.Range bgColor= {barColor} borderRadius="full" h="15px"
                />
              </Progress.Track>
            </Progress.Root>
          </Box>
        );
      })}
    </Stack>
  );
}
