
import { useState } from "react";
import {
  Box, Field, Text, Stack, Flex, Input, Button,
  Popover, Portal, IconButton, Progress
} from "@chakra-ui/react";
import {
  FaUtensils, FaTruck, FaDumbbell, FaShoppingCart, FaFilm,
  FaShoppingBag, FaHome, FaCreditCard, FaQuestion, FaMoneyBillWave,

} from "react-icons/fa";
import { BiPencil } from "react-icons/bi";

const categoryIconMap: { [key: string]: React.ReactElement } = {

  "Food": <FaUtensils />,
  "Delivery": <FaTruck />,
  "Gym": <FaDumbbell />,
  "Shopping": <FaShoppingBag />,
  "Entertainment": <FaFilm />,
  "Grocery": <FaShoppingCart />,
  "Rent": <FaHome />,
  "Loan": <FaCreditCard />,
  "Debt": <FaMoneyBillWave />,
  "Others": <FaQuestion />,
};

const defaultIcon = <FaQuestion />;

interface BudgetItemData {
  categoryId: number;
  categoryName: string;
  budget: number;
  spent: number;
};


function getBarColor(ratio: number) {
  if (ratio < 0.5) return "green.500";
  if (ratio >= 0.8) return "red.500";
  return "orange.400";
}

function BudgetItem({
  item,
  onSave,
  color = "white",
}: {
  item: BudgetItemData;
  index: number;
  onSave: (id: number, newBudget: number) => void;
  color?: "white" | "grey";
}) {
  const [tempBudget, setTempBudget] = useState(item.budget);

  const ratio = item.budget > 0 ? item.spent / item.budget : 0;
  const percent = Math.min(ratio * 100, 100);
  const barColor = getBarColor(ratio);

  const icon = categoryIconMap[item.categoryName] || defaultIcon;
  const bgColor = color === "grey" ? "#F2F2F2" : "#FFF";

  return (
    <Box
      bg={bgColor}
      p={5}
      rounded="xl"
      // shadow="sm"
      // borderWidth="1px"
      mb="5"
    >
      <Flex justify="space-between" align="center">
        <Flex align="center" gap={2}>
          <IconButton aria-label="icon" variant="subtle">
            {icon}
          </IconButton>

          <Text fontWeight="bold">{item.categoryName}</Text>


          <Popover.Root>
            <Popover.Trigger asChild>
              <button 
                className="text-gray-400 hover:text-gray-600"
                aria-label="Edit budget"
                title="Edit budget"
              >
                <BiPencil className="w-4 h-4" />
              </button>
            </Popover.Trigger>

            <Portal>
              <Popover.Positioner>
                <Popover.Content>
                  <Popover.Body>
                    <Stack gap="4">
                      <Field.Root>
                        <Field.Label>Set Budget</Field.Label>
                        <Input
                          type="number"
                          value={tempBudget}
                          onChange={(e) => setTempBudget(Number(e.target.value))}
                        />
                      </Field.Root>
                      <Button
                        size="sm"
                        colorScheme="blue"
                        onClick={() => onSave(item.categoryId, tempBudget)}
                      >
                        Save
                      </Button>
                    </Stack>
                  </Popover.Body>
                  <Popover.CloseTrigger />
                </Popover.Content>
              </Popover.Positioner>
            </Portal>
          </Popover.Root>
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
          <Progress.Range bgColor={barColor} borderRadius="full" h="15px" />
        </Progress.Track>
      </Progress.Root>
    </Box>
  );
}

export default function BudgetCard({
  items,
  onSave,
  color = "white",
}: {
  items: BudgetItemData[];
  onSave: (index: number, newBudget: number) => void;
  color?: "white" | "grey";
}) {
  return (
    <Stack>
      {items.map((item, i) => (
        <BudgetItem key={i} item={item} index={i} onSave={onSave} color={color} />
      ))}
    </Stack>
  );
}


