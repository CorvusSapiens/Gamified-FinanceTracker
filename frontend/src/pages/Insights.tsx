import { Stack } from "@chakra-ui/react";
// import AppLayout from "../components/pageLayout";
import DateSelector from "@/components/dateSelector/dateSelector";
import SpendTrend from "@/components/SpendingTrend/spendTrend";
import SpendingPieChart from "@/components/spendingPieChart/spendingPieChart";
import TransactionTable, { type Transaction, formatLocalDate, toUiTransactions } from "@/components/transactionLog/transactionLog";
import { userAPI } from "@/service/api";
import { useEffect, useState, useCallback } from "react";
import { createPortal } from "react-dom";
import { useOutletContext } from "react-router-dom";
import type { LayoutOutletContext } from "@/components/pageLayout";



const Insights = () => {
  const [items, setItems] = useState<Transaction[]>([]);
  const [range, setRange] = useState<{ begin: Date; end: Date }>()
  const onRangeChange = useCallback(async (r: { begin: Date; end: Date }) => {
    setRange(r);
  }, []);

  useEffect(() => {
    async function getTransactionLogList() {
      if (!range) return;
      const begin = range.begin;
      const end = range.end;
      const data = await userAPI.getTransactionLog(formatLocalDate(begin), formatLocalDate(end));
      setItems(toUiTransactions(data));
    }
    getTransactionLogList();
  }, [range]);

  const { headerHost, middleHost, rightHost } = useOutletContext<LayoutOutletContext>();
  const middleTitle = "Insights";
  const middleSubtitle = "Get a summary of your overall financial activities here.";

  const MiddleNode = (
    <Stack spaceY={4}>
      <DateSelector onChange={onRangeChange}/>
      <SpendTrend />
      <SpendingPieChart 
        startDate={range?.begin} 
        endDate={range?.end} 
      />       
    </Stack>
  );

  const RightNode = (
    <Stack spaceY={4}>
      <TransactionTable items={items} color="grey" showNote={false}/>
    </Stack>
  );

  const HeaderNode = (
    <>
      <div>
        <h1 style={{
          marginBottom: 4,
          fontSize: "44px",
          fontFamily: '"Abril Fatface", serif',
          color: "var(--text-primary, #404040)"
        }}>
          {middleTitle}
        </h1>
        <p style={{
          marginLeft: 4,
          fontFamily: '"Readex Pro", sans-serif',
          fontSize: 16,
          fontWeight: 400,
          color: "#AEAEAE"
        }}>
          {middleSubtitle}
        </p>
      </div>
    </>
  );

  return (
    <>
    {headerHost && createPortal(HeaderNode, headerHost)}
    {middleHost && createPortal(MiddleNode, middleHost)}
    {rightHost  && createPortal(RightNode,  rightHost)}
    </>
  )
};

export default Insights;