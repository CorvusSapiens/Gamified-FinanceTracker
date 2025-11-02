import { Stack } from "@chakra-ui/react";
// import AppLayout from "../components/pageLayout";
import TransactionTable, { type Transaction, formatLocalDate, toUiTransactions } from "@/components/transactionLog/transactionLog";
import SpendingTrend from "@/components/SpendingTrend/spendTrend"
import SpendingPieChart from "@/components/spendingPieChart/spendingPieChart";
import { SimpleBarChartCard as BarChartCard } from "@/components/barChartCards";
import AIAnalysisCard from "@/components/aiAnalysis";
import { userAPI } from "@/service/api";
import { useContext, useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { useOutletContext } from "react-router-dom";
import type { LayoutOutletContext } from "@/components/pageLayout";
import HeaderNode from "@/components/layoutNodes/HeaderNode";
import { useCurrentLedger } from "@/service/currentLedgerContext";
import { TransactionsContext } from "@/components/pageLayout"
import showAchievementToast from "@/components/achievement/achivementToast";

const Home = () => {
  const startOfDay = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate());
  const addDays = (d: Date, n: number) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
  const weekIndexMonStart = (d: Date) => (d.getDay() + 6) % 7; // 0..6, 0=Mon
  const startOfWeekMon = (d: Date) => addDays(startOfDay(d), -weekIndexMonStart(d));
  const weekStart = startOfWeekMon(new Date());
  const weekEnd = addDays(weekStart, 6);
  const begin = formatLocalDate(weekStart);
  const end   = formatLocalDate(weekEnd);
  const [items, setItems] = useState<Transaction[]>([]);

  const { currentLedgerId } = useCurrentLedger();
  const register = useContext(TransactionsContext)?.register;

  const fetchTransactionList = async() => {
    if (!currentLedgerId) {return}
    const data = await userAPI.getTransactionLog(begin, end, undefined, currentLedgerId);
    setItems(toUiTransactions(data));
  }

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
    fetchTransactionList();
  }, [currentLedgerId]);

  useEffect(() => {
    if (!register) {return};
    register(fetchTransactionList);
  }, [register, fetchTransactionList]);

  const { headerHost, middleHost, rightHost, setRightVisible, setShowSwitchClick} = useOutletContext<LayoutOutletContext>();

  useEffect(() => {
    setRightVisible(true)
    setShowSwitchClick?.(true) 
  }, [setRightVisible, setShowSwitchClick])

  const MiddleNode = (
    <Stack spaceY={4}>
      <AIAnalysisCard startDate={begin} endDate={end} />
      <BarChartCard />
      <TransactionTable items={items} showNote />
    </Stack>
  );

  const RightNode = (
    <Stack spaceY={4}>
      <SpendingTrend 
        color="grey" 
        startDate={weekStart}
        endDate={weekEnd}
      />
      <SpendingPieChart color="grey" />
    </Stack>
  );

  const headerNode = (<HeaderNode middleTitle="Week Expense" middleSubtitle="Get summary of your weekly online transactions here. " />)

  return (
    <>
      {headerHost && createPortal(headerNode, headerHost)}
      {middleHost && createPortal(MiddleNode, middleHost)}
      {rightHost  && createPortal(RightNode,  rightHost)}
    </>
  );
};

export default Home;
