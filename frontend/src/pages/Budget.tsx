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
import HeaderNode from "@/components/layoutNodes/HeaderNode";
import SpendTrend from "@/components/SpendingTrend/spendTrend";
import SpendingPiechart from "@/components/spendingPieChart/spendingPieChart";
import { EnhancedBarChartCard } from "@/components/barChartCards";
import { useCurrentLedger } from "@/service/currentLedgerContext";
import { SimpleBarChartCard as BarChartCard } from "@/components/barChartCards";
import showAchievementToast from "@/components/achievement/achivementToast";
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
  // const [ledgers, setLedgers] = useState<Ledger[]>([]);
  // const [selectedLedger, setSelectedLedger] = useState<number | null>(null);
  const [openNewBudgetDialog, setOpenNewBudgetDialog] = useState(false);
  const { currentLedgerId, isLoading: ledgerLoading } = useCurrentLedger();


  // const fetchLedgerList = async () => {
  //   const data = await userAPI.getLedgerList();
  //   setLedgers(data.ledgersList);
  //   // console.log("ledgerList response:", data);
  //   if (data.ledgersList.length > 0) {
  //     setSelectedLedger(data.ledgersList[0].id);
  //   }
  // }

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
    // fetchLedgerList();
    if (!currentLedgerId || ledgerLoading) return;
  }, [currentLedgerId, ledgerLoading]);

  useEffect(() => {
    if (currentLedgerId !== null) {
      fetchBudgetData(currentLedgerId);
    }
  }, [currentLedgerId]);
  // console.log("Selected Ledger:", selectedLedger);

  const handleSaveOverview = async (newMonthly: number) => {
    if (!currentLedgerId) return;
    try {
      await userAPI.updateBudget(currentLedgerId, newMonthly);
      fetchBudgetData(currentLedgerId);
    } catch (err) {
      console.error("Failed to update budget:", err);
    }
  };

  const handleSaveCategory = async (categoryId: number, newBudget: number) => {
    if (!currentLedgerId) return;
    try {
      await userAPI.updateCategoryBudget(currentLedgerId, categoryId, newBudget);
      fetchBudgetData(currentLedgerId);
    } catch (err) {
      console.error("Failed to update category budget:", err);
    }
  };

    const { headerHost, middleHost, rightHost, setRightVisible, setShowSwitchClick} = useOutletContext<LayoutOutletContext>();

    useEffect(() => {
        setRightVisible(true)
        setShowSwitchClick?.(true) 
    }, [setRightVisible, setShowSwitchClick])

  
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
    <Stack spaceY={4}>{}
      <BarChartCard
        color="grey"
        // ledgerId={currentLedgerId ?? undefined}
        // startDate={new Date()}
        // endDate={new Date()}
      />
      <SpendTrend 
      color="grey" 
      />
      <SpendingPiechart 
        startDate={new Date()}
        endDate={new Date()}
        color="grey"
      />
    </Stack>
  );

  // const ledgerSelectButton = (<LedgerSelectButton
  //           ledgers={ledgers}
  //           selectedLedger={selectedLedger}
  //           onSelectLedger={setSelectedLedger}
  //         />)

  // const headerNode = (<HeaderNode middleTitle={"Budgets"} middleSubtitle={"Get an overview of your budgets and spending goals here. "} OtherComponents={ledgerSelectButton} onAddClick={() => setOpenNewBudgetDialog(true)} /> )
  const headerNode = (<HeaderNode middleTitle={"Budgets"} middleSubtitle={"Get an overview of your budgets and spending goals here. "}  onAddClick={() => setOpenNewBudgetDialog(true)} /> )


  return (
    <>
      {headerHost && createPortal(headerNode, headerHost)}
      {middleHost && createPortal(MiddleNode, middleHost)}
      {rightHost  && createPortal(RightNode,  rightHost)}
      <CreateCategoryBudgetDialog isOpen={openNewBudgetDialog} onClose={() => setOpenNewBudgetDialog(false)} ledgerId={currentLedgerId} onSuccess={()=> fetchBudgetData(currentLedgerId!)} />
    </>
  );
};

export default Budget;