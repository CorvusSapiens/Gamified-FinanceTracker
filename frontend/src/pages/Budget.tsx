import { Flex, Box } from "@chakra-ui/react";
import OverviewCard from "@/components/budget/budgetOverview";
import BudgetCard from "@/components/budget/budgetCard";


const Budget = () => (
  <Flex minH="100vh">
    {/* Center Area - 40% width */}
    <Box w="50%" bg="gray.100" p={8}>
        <Flex direction="column" gap={8}>
            <OverviewCard />
            <BudgetCard />
        </Flex>
    </Box>
    

  </Flex>
);

export default Budget;