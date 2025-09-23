import { Stack } from "@chakra-ui/react";
import AppLayout from "../components/pageLayout";

import DateSelector from "@/components/dateSelector/dateSelector";
import SpendTrend from "@/components/SpendingTrend/spendTrend";
import SpendingPieChart from "@/components/spendingPieChart/spendingPieChart";


const Insights = () => {
  return (
    <AppLayout 
      middleTitle="Insghts"
      middleSubtitle="Get a summary of your overall financial activities here."
      middle={
        <Stack spaceY={4}>
            <DateSelector />
            <SpendTrend />
            <SpendingPieChart />
        </Stack>
      }
      right={
        <Stack spaceY={4}>

        </Stack>
      }
    />
  )
};

export default Insights;