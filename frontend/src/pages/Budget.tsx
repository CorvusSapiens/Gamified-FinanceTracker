import { useEffect, useState } from "react";
import { Stack } from "@chakra-ui/react";
// import AppLayout from "../components/pageLayout";
import CreateCategoryBudgetDialog from "./modal/CreateBudget/CreateCategoryBudgetDialog";
import Overview from "@/components/budget/budgetOverview";
import BudgetCard from "@/components/budget/budgetCard";
import { userAPI } from "@/service/api";
import LedgerSelectButton from "@/components/ledgersList/LedgerSelectButton";
import { createPortal } from "react-dom";
import { useOutletContext } from "react-router-dom";
import type { LayoutOutletContext } from "@/components/pageLayout";


interface BudgetOverview {
  spent: number;
  left: number;
  monthly: number;
  daily: number;
  percentUsed: number;
  categories: string[];
  note: string;
}

interface CategoryBudget {
  id: number;
  category: string;
  budget: number;
  spent: number;
}

interface Ledger {
  id: number;
  name: string;
}

const Budget = () => {
  const [overview, setOverview] = useState<BudgetOverview | null>(null);
  const [categories, setCategories] = useState<CategoryBudget[]>([]);
  const [ledgers, setLedgers] = useState<Ledger[]>([]);
  const [selectedLedger, setSelectedLedger] = useState<number | null>(null);
  const [openNewBudgetDialog, setOpenNewBudgetDialog] = useState(false);

  const fetchLedgerList = async () => {
    const data = await userAPI.getLedgerList();
    setLedgers(data.ledgersList);
    console.log("ledgerList response:", data);
    if (data.ledgersList.length > 0) {
      setSelectedLedger(data.ledgersList[0].id);
    }
  }

  const fetchBudgetData = async (ledgerId: number) => {
    try {
      const data = await userAPI.getBudget(ledgerId);
      setOverview({
        spent: data.totalSpent,
        monthly: data.monthlyBudget,
        left: data.monthlyBudget - data.totalSpent,
        daily: Math.round(data.monthlyBudget / 30),
        percentUsed: data.monthlyBudget ? Math.round((data.totalSpent / data.monthlyBudget) * 100) : 0,
        categories: data.categories.map((c) => c.categoryName),
        note: "Consider reviewing your upcoming expenses and see where you can save.",
      });
      setCategories(data.categories);
    } catch (err) {
      console.error("Failed to load budget data:", err);
    }
  };


  useEffect(() => {
    fetchLedgerList();
  }, []);



  useEffect(() => {
    if (selectedLedger !== null) {
      fetchBudgetData(selectedLedger);
    }
  }, [selectedLedger]);
  console.log("Selected Ledger:", selectedLedger);

  const handleSaveOverview = async (newMonthly: number) => {
    if (!selectedLedger) return;
    try {
      await userAPI.updateBudget(selectedLedger, newMonthly);
      fetchBudgetData(selectedLedger);
    } catch (err) {
      console.error("Failed to update budget:", err);
    }
  };

  const handleSaveCategory = async (categoryId: number, newBudget: number) => {
    if (!selectedLedger) return;
    try {
      await userAPI.updateCategoryBudget(selectedLedger, categoryId, newBudget);
      fetchBudgetData(selectedLedger);
    } catch (err) {
      console.error("Failed to update category budget:", err);
    }
  };

  const { headerHost, middleHost, rightHost } = useOutletContext<LayoutOutletContext>();
  const middleTitle="Budgets"
  const middleSubtitle="Get an overview of your budgets and spending goals here."

  const MiddleNode = (
    <Stack spaceY={4}>
      {overview && (
        <>
          <Overview
            spent={overview.spent}
            left={overview.left}
            monthly={overview.monthly}
            daily={overview.daily}
            percentUsed={overview.percentUsed}
            categories={overview.categories}
            note="Consider reviewing your upcoming expenses and see where you can save."
            onSave={handleSaveOverview}
          />
          <BudgetCard
            items={categories}
            onSave={handleSaveCategory}
          />
        </>
      )}
    </Stack>
  );

  const RightNode = (
    <Stack spaceY={4}>{}</Stack>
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
      <CreateCategoryBudgetDialog isOpen={openNewBudgetDialog} onClose={() => setOpenNewBudgetDialog(false)} ledgerId={selectedLedger} onSuccess={()=> fetchBudgetData(selectedLedger!)} />
    </>
  );
};

export default Budget;