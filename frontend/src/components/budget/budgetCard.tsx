// import { useState } from "react";
// import {
//     Box, Field, Textarea, Text, Stack, Flex, Input, Button,
//     Popover, Portal,
//     IconButton, Progress
// } from "@chakra-ui/react";
// import { FaUtensils, FaTruck, FaDumbbell } from "react-icons/fa";
// import { BiPencil } from "react-icons/bi";


// const initialData = [
//     { category: "Food", budget: 500, spent: 250.67, icon: <FaUtensils /> },
//     { category: "Delivery", budget: 100, spent: 99, icon: <FaTruck /> },
//     { category: "Gym", budget: 100, spent: 20, icon: <FaDumbbell /> },
// ];


// function getBarColor(ratio: number) {
//     if (ratio < 0.5) return "green.500";
//     if (ratio >= 0.8) return "red.500";
//     return "orange.400";
// }

// export default function BudgetCard() {

//     const [items, setItems] = useState(initialData);

//     const handleSave = (index: number, newBudget: number) => {
//     const newItems = [...items];
//     newItems[index].budget = newBudget;
//     setItems(newItems);
//   };


//     return (
//         <Stack >
//             {items.map((item, i) => {
//                 const ratio = item.spent / item.budget;
//                 const percent = Math.min(ratio * 100, 100);
//                 const barColor = getBarColor(ratio);
//                 const [tempBudget, setTempBudget] = useState(item.budget);


//                 return (
//                     <Box
//                         key={i}
//                         bg="white"
//                         p={5}
//                         rounded="xl"
//                         shadow="sm"
//                         borderWidth="1px"
//                         mb="5"
//                     >
//                         <Flex justify="space-between" align="center" >
//                             <Flex align="center" gap={2}>
//                                 <IconButton
//                                     aria-label="Call support"

//                                     variant="subtle"
//                                 >
//                                     {item.icon}
//                                 </IconButton>

//                                 <Text fontWeight="bold">{item.category}</Text>

//                                 <Popover.Root >
//                                     <Popover.Trigger asChild>
//                                         <button
//                                             className="text-gray-400 hover:text-gray-600"
//                                         >
//                                             <BiPencil className="w-4 h-4" />
//                                         </button>
//                                     </Popover.Trigger>

//                                     <Portal>
//                                         <Popover.Positioner>
//                                             <Popover.Content>
//                                                 <Popover.Body>
//                                                     <Stack gap="4">
//                                                         <Field.Root>
//                                                             <Field.Label>Set Budget</Field.Label>
//                                                             <Input              
//                                                             type="number"
//                                                             value={tempBudget}
//                                                             onChange={(e) =>
//                                                             setTempBudget(Number(e.target.value))
//                                                             } />
//                                                         </Field.Root>
//                                                     </Stack>
//                                                 </Popover.Body>
//                                                 <Popover.CloseTrigger />
//                                             </Popover.Content>
//                                         </Popover.Positioner>
//                                     </Portal>
//                                 </Popover.Root>
//                             </Flex>
//                             <Text fontWeight="semibold" color="gray.700">
//                                 Spent ${item.spent}
//                             </Text>
//                         </Flex>

//                         <Text fontSize="sm" color="gray.500" mb={2}>
//                             Each Month: ${item.budget}
//                         </Text>

//                         <Progress.Root
//                             value={percent}
//                             className="w-full rounded-full bg-gray-200"
//                         >
//                             <Progress.Track className="bg-gray-200" h="15px" borderRadius="full">
//                                 <Progress.Range bgColor={barColor} borderRadius="full" h="15px"
//                                 />
//                             </Progress.Track>
//                         </Progress.Root>
//                     </Box>
//                 );
//             })}
//         </Stack>
//     );
// }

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

type BudgetItemData={
  category: string;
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
  index,
  onSave,
}: {
  item: BudgetItemData;
  index: number;
  onSave: (i: number, newBudget: number) => void;
}) {
  const [tempBudget, setTempBudget] = useState(item.budget);

  const ratio = item.spent / item.budget;
  const percent = Math.min(ratio * 100, 100);
  const barColor = getBarColor(ratio);

  const icon = categoryIconMap[item.category] || defaultIcon;

  return (
    <Box
      bg="white"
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

          <Text fontWeight="bold">{item.category}</Text>

          
          <Popover.Root>
            <Popover.Trigger asChild>
              <button className="text-gray-400 hover:text-gray-600">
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
                        onClick={() => onSave(index, tempBudget)}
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

export default function BudgetCard( {
  items,
  onSave,
}: {
  items: BudgetItemData[];
  onSave: (index: number, newBudget: number) => void;
}) {
  return (
    <Stack>
      {items.map((item, i) => (
        <BudgetItem key={i} item={item} index={i} onSave={onSave} />
      ))}
    </Stack>
  );
}


