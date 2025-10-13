
// // import { useState } from "react";
// // import { PieChart, Pie, Cell } from "recharts";
// // import { Flex, Box, Heading, Text } from "@chakra-ui/react";
// // import { BudgetSummary } from "./BudgetSummary";

// // const data = [
// //   { name: "spent", value: 2000 },
// //   { name: "left", value: 1000 },
// // ];

// // const COLORS = ["#FF5F00", "#EBEBEB"];

// // export default function OverviewCard() {
// //   const spent = data.find((d) => d.name === "spent")?.value ?? 0;
// //   const left = data.find((d) => d.name === "left")?.value ?? 0;

// //   const [monthly, setMonthly] = useState(3000);
// //   const [daily, setDaily] = useState(Math.round(3000 / 30));

// //   return (
// //     <Flex
// //       gap={6}
// //       wrap="wrap"
// //       align="center"
// //       boxShadow="none"
// //       borderRadius="2xl"
// //       p={4}
// //       bg="#FFF"
// //     >
      
// //       <Flex direction="column" flex="1" minW="260px" maxW="320px">
// //         <Heading size="sm" color="gray.700" mb={2} ml={2}>
// //           Overview
// //         </Heading>

// //         <Box position="relative" w="300px" h="200px">
// //           <PieChart width={300} height={200}>
// //             <Pie
// //               data={data}
// //               dataKey="value"
// //               startAngle={210}
// //               endAngle={-30}
// //               innerRadius={80}
// //               outerRadius={100}
// //               paddingAngle={3}
// //               cornerRadius={4}
// //               stroke="none"
// //             >
// //               {data.map((_, index) => (
// //                 <Cell key={`cell-${index}`} fill={COLORS[index]} />
// //               ))}
// //             </Pie>
// //           </PieChart>

          
// //           <Flex
// //             position="absolute"
// //             top="80px"
// //             w="full"
// //             justify="center"
// //             gap={4}
// //             align="start"
// //           >
// //             <Box textAlign="right">
// //               <Text fontSize="xs" color="gray.500">
// //                 spend
// //               </Text>
// //               <Text fontSize="xl" fontWeight="bold" color="black">
// //                 ${spent}
// //               </Text>
// //             </Box>

// //             {/* <Divider orientation="vertical" h="20" bg="gray.300" /> */}

// //             <Box textAlign="left">
// //               <Text fontSize="xs" color="gray.500">
// //                 left
// //               </Text>
// //               <Text fontSize="xl" fontWeight="bold" color="green.600">
// //                 ${left}
// //               </Text>
// //             </Box>
// //           </Flex>
// //         </Box>
// //       </Flex>

      
      

      
// //       <Flex flex="1" minW="200px" direction="column" justify="center">
// //         <BudgetSummary
// //           monthly={monthly}
// //           daily={daily}
// //           percentUsed={80}
// //           note="Consider reviewing your upcoming expenses and see where you can save."
// //           categories={["Food", "Delivery", "Gym"]}
// //           onSave={(newMonthly, newDaily) => {
// //             setMonthly(newMonthly);
// //             setDaily(newDaily);
// //           }}
// //         />
// //       </Flex>
// //     </Flex>
// //   );
// // }

// import { PieChart, Pie, Cell } from "recharts";
// import { Flex, Box, Heading, Text } from "@chakra-ui/react";
// import { BudgetSummary } from "./BudgetSummary";

// const COLORS = ["#FF5F00", "#EBEBEB"];

// export default function OverviewCard({
//   spent,
//   left,
//   monthly,
//   daily,
//   percentUsed,
//   categories,
//   note,
//   onSave,
// }: {
//   spent: number;
//   left: number;
//   monthly: number;
//   daily: number;
//   percentUsed: number;
//   categories: string[];
//   note: string;
//   onSave: (newMonthly: number, newDaily: number) => void;
// }) {
//   return (
//     <Flex gap={6} wrap="wrap" align="center" borderRadius="2xl" p={4} bg="#FFF">
//       <Flex direction="column" flex="1" minW="260px" maxW="320px">
//         <Heading size="sm" color="gray.700" mb={2} ml={2}>
//           Overview
//         </Heading>

//         <Box position="relative" w="300px" h="200px">
//           <PieChart width={300} height={200}>
//             <Pie
//               data={[
//                 { name: "spent", value: spent },
//                 { name: "left", value: left },
//               ]}
//               dataKey="value"
//               startAngle={210}
//               endAngle={-30}
//               innerRadius={80}
//               outerRadius={100}
//               paddingAngle={3}
//               cornerRadius={4}
//               stroke="none"
//             >
//               <Cell fill={COLORS[0]} />
//               <Cell fill={COLORS[1]} />
//             </Pie>
//           </PieChart>

//           <Flex position="absolute" top="80px" w="full" justify="center" gap={4}>
//             <Box textAlign="right">
//               <Text fontSize="xs" color="gray.500">spend</Text>
//               <Text fontSize="xl" fontWeight="bold">${spent}</Text>
//             </Box>
//             <Box textAlign="left">
//               <Text fontSize="xs" color="gray.500">left</Text>
//               <Text fontSize="xl" fontWeight="bold" color="green.600">${left}</Text>
//             </Box>
//           </Flex>
//         </Box>
//       </Flex>

//       <Flex flex="1" minW="200px" direction="column" justify="center">
//         <BudgetSummary
//           monthly={monthly}
//           daily={daily}
//           percentUsed={percentUsed}
//           note={note}
//           categories={categories}
//           onSave={onSave}
//         />
//       </Flex>
//     </Flex>
//   );
// }


import { PieChart, Pie, Cell } from "recharts";
import { Flex, Box, Heading, Text, Input, Button, Stack } from "@chakra-ui/react";
import { useState } from "react";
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
  onSave: (newMonthly: number, newDaily: number) => void;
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
}:  OverviewCardProps) {
  const [open, setOpen] = useState(false);
  const [tempMonthly, setTempMonthly] = useState(monthly);

  const handleSave = () => {
    const newDaily = Math.round(tempMonthly / 30);
    onSave(tempMonthly, newDaily); 
    setOpen(false);
  };

  return (
    <Flex gap={6} wrap="wrap" align="center" borderRadius="2xl" p={4} bg="#FFF">
      
      <Flex direction="column" flex="1" minW="260px" maxW="320px">
        <Heading size="sm" color="gray.700" mb={2} ml={2}>
          Overview
        </Heading>

        <Box position="relative" w="300px" h="200px">
          <PieChart width={300} height={200}>
            <Pie
              data={[
                { name: "spent", value: spent },
                { name: "left", value: left },
              ]}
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
