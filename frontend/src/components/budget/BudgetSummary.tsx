// import React, { useState } from "react";
// import { BiPencil } from "react-icons/bi";
// import {
//   Popover, Portal, Input, Button, Stack, Box, Text,Flex
// } from "@chakra-ui/react";

// interface BudgetSummaryProps {
//   monthly: number;       
//   daily?: number;        
//   percentUsed: number;   
//   note: string;          
//   categories: string[];  
//   onSave?: (newMonthly: number, newDaily: number) => void; 
// }

// export const BudgetSummary: React.FC<BudgetSummaryProps> = ({
//   monthly,
//   daily,
//   percentUsed,
//   note,
//   categories,
//   onSave,
// }) => {
//   const [open, setOpen] = useState(false);
//   const [tempMonthly, setTempMonthly] = useState(monthly);

//   const handleSave = () => {
//     const newDaily = Math.round(tempMonthly / 30); 
//     onSave?.(tempMonthly, newDaily);
//     setOpen(false); 
//   };

//   return (
//     <div className="pl-8 flex flex-col justify-center">
//       <div className="flex items-center gap-2 mb-2">
//         <h2 className="!text-l !font-bold">Each Month</h2>

//         <Popover.Root open={open} onOpenChange={(e) => setOpen(e.open)}>
//           <Popover.Trigger asChild>
//             <button
//               onMouseDown={(e) => e.preventDefault()}
//               className="text-gray-400 hover:text-gray-600"
//             >
//               <BiPencil className="w-4 h-4" size={20} />
//             </button>
//           </Popover.Trigger>

//           <Portal>
//             <Popover.Positioner>
//               <Popover.Content>
//                 <Popover.Arrow />
//                 <Popover.Body>
//                   <Stack gap="4">
//                     <Box>
//                       <Text fontSize="sm" mb={1}>Set Monthly Budget</Text>
//                       <Input
//                         type="number"
//                         value={tempMonthly}
//                         onChange={(e) => setTempMonthly(Number(e.target.value))}
//                       />
//                     </Box>
//                     <Button size="sm" colorScheme="blue" onClick={handleSave}>
//                       Save
//                     </Button>
//                   </Stack>
//                 </Popover.Body>
//                 <Popover.CloseTrigger />
//               </Popover.Content>
//             </Popover.Positioner>
//           </Portal>
//         </Popover.Root>
//       </div>


//       <Flex direction="column" gap={2} mb={2} mt={1}>
//         <Flex align="baseline" gap={2}>
//           <Text fontSize="2xl" fontWeight="bold" color="blue.500">
//             ${monthly}
//           </Text>
//           {daily && (
//             <Text color="gray.400">~ ${daily} each day</Text>
//           )}
//         </Flex>

//         <Text color="gray.600" fontSize="sm" fontWeight="medium" mx={1}>
//           You’ve used {percentUsed}% of your budget. {note}
//         </Text>

//         <Text color="gray.400" fontSize="xs">
//           Top spending categories: {categories.join(", ")}
//         </Text>
//       </Flex>
//     </div>
//   );
// };

