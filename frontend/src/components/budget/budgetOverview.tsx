// import { PieChart, Pie, Cell } from "recharts";
// import { BudgetSummary } from "./BudgetSummary";
// import { useState } from "react";

// const data = [
//   { name: "spent", value: 2000 },
//   { name: "left", value: 1000 },
// ];

// const COLORS = ["#FF5F00", "#EBEBEB"];

// export default function OverviewCard() {
//   const spent = data.find((d) => d.name === "spent")?.value ?? 0;
//   const left = data.find((d) => d.name === "left")?.value ?? 0;
//   // const monthly = 3000;
//   const [monthly, setMonthly] = useState(3000);
//   const [daily, setDaily] = useState(Math.round(3000 / 30));

//   return (
//     <div className="bg-white rounded-lg shadow p-6 flex items-center gap-4">
//       <div className="flex flex-col justify-center  w-[280px]">
//         <h2 className="!text-l !font-bold mb-2 !ml-4 self-start !text-gray-700 !mt-1">Overview</h2>
//         <div className="relative w-[300px] h-[200px] ">
//           <PieChart width={300} height={200}>
//             <Pie
//               data={data}
//               dataKey="value"
//               startAngle={210}
//               endAngle={-30}
//               innerRadius={80}
//               outerRadius={100}
//               paddingAngle={3}
//               cornerRadius={4}
//               stroke="none"
//             >
//               {data.map((_, index) => (
//                 <Cell key={`cell-${index}`} fill={COLORS[index]} />
//               ))}
//             </Pie>
//           </PieChart>


//           <div className="absolute top-[80px] w-full flex justify-center gap-2 items-start">
//             <div className="text-right">
//               <p className="!text-xs text-gray-500">spend</p>
//               <p className="!text-xl !font-bold text-black">${spent}</p>
//             </div>
//             <div className="w-px h-20 bg-gray-300 !-mt-8"></div>
//             <div className="text-left">
//               <p className="!text-xs text-gray-500">left</p>
//               <p className="!text-xl !font-bold text-green-600">${left}</p>
//             </div>
//           </div>
//         </div>
//       </div>
//       <div className="w-px h-45 bg-gray-300 !-mt-4"></div>
//       <div className="flex-2 h-[100px] flex flex-col justify-center">
//         <BudgetSummary
//           monthly={monthly}
//           daily={daily}
//           percentUsed={80}
//           note="Consider reviewing your upcoming expenses and see where you can save."
//           categories={["Food", "Delivery", "Gym"]}
//           onSave={(newMonthly, newDaily) => {
//           setMonthly(newMonthly);
//           setDaily(newDaily);
//           }}
//         />
//       </div>
//     </div>
//   );
// }
import { useState } from "react";
import { PieChart, Pie, Cell } from "recharts";
import { Flex, Box, Heading, Text } from "@chakra-ui/react";
import { BudgetSummary } from "./BudgetSummary";

const data = [
  { name: "spent", value: 2000 },
  { name: "left", value: 1000 },
];

const COLORS = ["#FF5F00", "#EBEBEB"];

export default function OverviewCard() {
  const spent = data.find((d) => d.name === "spent")?.value ?? 0;
  const left = data.find((d) => d.name === "left")?.value ?? 0;

  const [monthly, setMonthly] = useState(3000);
  const [daily, setDaily] = useState(Math.round(3000 / 30));

  return (
    <Flex
      gap={6}
      wrap="wrap"
      align="center"
      boxShadow="none"
      borderRadius="2xl"
      p={4}
      bg="#FFF"
    >
      
      <Flex direction="column" flex="1" minW="260px" maxW="320px">
        <Heading size="sm" color="gray.700" mb={2} ml={2}>
          Overview
        </Heading>

        <Box position="relative" w="300px" h="200px">
          <PieChart width={300} height={200}>
            <Pie
              data={data}
              dataKey="value"
              startAngle={210}
              endAngle={-30}
              innerRadius={80}
              outerRadius={100}
              paddingAngle={3}
              cornerRadius={4}
              stroke="none"
            >
              {data.map((_, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index]} />
              ))}
            </Pie>
          </PieChart>

          
          <Flex
            position="absolute"
            top="80px"
            w="full"
            justify="center"
            gap={4}
            align="start"
          >
            <Box textAlign="right">
              <Text fontSize="xs" color="gray.500">
                spend
              </Text>
              <Text fontSize="xl" fontWeight="bold" color="black">
                ${spent}
              </Text>
            </Box>

            {/* <Divider orientation="vertical" h="20" bg="gray.300" /> */}

            <Box textAlign="left">
              <Text fontSize="xs" color="gray.500">
                left
              </Text>
              <Text fontSize="xl" fontWeight="bold" color="green.600">
                ${left}
              </Text>
            </Box>
          </Flex>
        </Box>
      </Flex>

      
      {/* <Divider orientation="vertical" h="120px" display={{ base: "none", md: "block" }} /> */}

      
      <Flex flex="1" minW="200px" direction="column" justify="center">
        <BudgetSummary
          monthly={monthly}
          daily={daily}
          percentUsed={80}
          note="Consider reviewing your upcoming expenses and see where you can save."
          categories={["Food", "Delivery", "Gym"]}
          onSave={(newMonthly, newDaily) => {
            setMonthly(newMonthly);
            setDaily(newDaily);
          }}
        />
      </Flex>
    </Flex>
  );
}
