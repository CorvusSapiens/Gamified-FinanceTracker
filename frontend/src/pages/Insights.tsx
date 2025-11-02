import { Stack } from "@chakra-ui/react";
// import AppLayout from "../components/pageLayout";
import DateSelector from "@/components/dateSelector/dateSelector";
import SpendTrend from "@/components/SpendingTrend/spendTrend";
import SpendingPieChart from "@/components/spendingPieChart/spendingPieChart";
import { SmartBarChartCard } from "@/components/barChartCards";
import TransactionTable, { type Transaction, formatLocalDate, toUiTransactions } from "@/components/transactionLog/transactionLog";
import { userAPI } from "@/service/api";
import { useEffect, useState, useCallback } from "react";
import { createPortal } from "react-dom";
import { useOutletContext } from "react-router-dom";
import type { LayoutOutletContext } from "@/components/pageLayout";
import HeaderNode from "@/components/layoutNodes/HeaderNode";
import { useCurrentLedger } from "@/service/currentLedgerContext";
import showAchievementToast from "@/components/achievement/achivementToast";



const Insights = () => {
  const { currentLedgerId } = useCurrentLedger();
  const [items, setItems] = useState<Transaction[]>([]);
  const [range, setRange] = useState<{ begin: Date; end: Date }>()
  const onRangeChange = useCallback(async (r: { begin: Date; end: Date }) => {
    setRange(r);
  }, []);

  useEffect(() => {
    const storedAchievements = localStorage.getItem("pendingAchievements");
    if (storedAchievements) {
      const achievements = JSON.parse(storedAchievements);
      achievements.forEach((achievement: any, index: number) => {
        setTimeout(() => {
          showAchievementToast(achievement);
        }, index * 1000);
      });
      localStorage.removeItem("pendingAchievements");
    }
  }, []);


  useEffect(() => {
    async function getTransactionLogList() {
      if (!range) return;
      const begin = range.begin;
      const end = range.end;
      const data = await userAPI.getTransactionLog(formatLocalDate(begin), formatLocalDate(end));
      setItems(toUiTransactions(data));
      //const currentLedgerId  = useCurrentLedger();
    }
    getTransactionLogList();
  }, [range]);

  const { headerHost, middleHost, rightHost, setRightVisible, setShowSwitchClick } = useOutletContext<LayoutOutletContext>();

  const MiddleNode = (
    <Stack spaceY={4}>
      <DateSelector onChange={onRangeChange}/>
      <SmartBarChartCard 
        startDate={range?.begin} 
        endDate={range?.end}
        color="white"
      />
      <SpendTrend 
        startDate={range?.begin} 
        endDate={range?.end}
        ledgerId={currentLedgerId}
      />
      <SpendingPieChart 
        startDate={range?.begin} 
        endDate={range?.end} 
        ledgerId={currentLedgerId}
      />       
    </Stack>
  );

  const RightNode = (
    <Stack spaceY={4}>
      <TransactionTable items={items} color="grey" showNote={false}/>
    </Stack>
  );

  const headerNode = (<HeaderNode middleTitle="Insights" middleSubtitle="Get a summary of your overall financial activities here. " /> )

  useEffect(() => {
    setRightVisible(true);
    setShowSwitchClick?.(true);
  }, [setRightVisible, setShowSwitchClick]);

  return (
    <>
    {headerHost && createPortal(headerNode, headerHost)}
    {middleHost && createPortal(MiddleNode, middleHost)}
    {rightHost  && createPortal(RightNode,  rightHost)}
    </>
  )
};

export default Insights;