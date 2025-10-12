
import { useEffect, useState } from "react";
import {

  Stack,
  useDisclosure,

} from "@chakra-ui/react";
import AppLayout from "../components/pageLayout";
import CreateCategoryBudgetDialog from "./modal/CreateBudget/CreateCategoryBudgetDialog";
import Overview from "@/components/budget/budgetOverview";
import BudgetCard from "@/components/budget/budgetCard";
import { userAPI } from "@/service/api";
import LedgerSelectButton from "@/components/ledgersList/LedgerSelectButton"; 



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
  const { isOpen, onOpen, onClose } = useDisclosure();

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

  return (
    <>
      <AppLayout

        middleTitle="Budgets"
        middleSubtitle="Get an overview of your budgets and spending goals here."
        OtherComponents={
          <LedgerSelectButton
            ledgers={ledgers}
            selectedLedger={selectedLedger}
            onSelectLedger={setSelectedLedger}
          />
        }
        onAddClick={onOpen}
        middle={
          <Stack spaceY={4}>
              {/* <Flex justify="flex-end">
            <Menu.Root closeOnSelect={true}>
              <Menu.Trigger asChild>
                <Button
                  aria-label="Select Ledger"
                  variant="outline"
                  size="sm"
                  rounded="md"

                >
                <RiBookletLine className="w-5 h-5 mr-2" />
                </Button>
              </Menu.Trigger>
              <Portal>
                <Menu.Positioner>
                  <Menu.Content maxH="200px" minW="10rem" overflowY="auto" >
                    <Menu.RadioItemGroup
                      value={selectedLedger !== null ? selectedLedger.toString() : undefined}
                      onValueChange={(e) =>
                        setSelectedLedger(Number(e.value))
                      }>
                      {ledgers.map((ledger) => (
                        <Menu.RadioItem key={ledger.id} value={ledger.id.toString()}>
                          {ledger.title}
                          <Menu.ItemIndicator />
                        </Menu.RadioItem>
                      ))}
                    </Menu.RadioItemGroup>
                  </Menu.Content>
                </Menu.Positioner>
              </Portal>
            </Menu.Root>
            </Flex> */}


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
        }
        right={<Stack spaceY={4}>{/* 右侧图表 */}</Stack>}
      />
      {/* <CreateCategoryBudgetDialog isOpen={isOpen} onClose={onClose} /> */}
    </>
  );
};

export default Budget;
