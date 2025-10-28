import { Stack } from "@chakra-ui/react";
// import AppLayout from "../components/pageLayout";
import CreateLedgerDialog from "./modal/CreateLedger/CreateLedgerDialog";
import { createContext, useEffect, useState } from "react"
import type { LedgerListItem } from "@/components/ledgersList/LedgersCard";
import { userAPI } from "@/service/api";
import LedgerList from "@/components/ledgersList/LedgersList";
import LedgersInvitationButton from "@/components/ledgersInvitation/LedgersInvitationButton";
import type { LedgersInvitationListItemData } from "@/components/ledgersInvitation/LedgersInvitationListItem";
import OverviewCard from "@/components/budget/budgetOverview";
import BudgetCard from "@/components/budget/budgetCard";
import TransactionTable, { type Transaction, formatLocalDate, toUiTransactions } from "@/components/transactionLog/transactionLog";
import { createPortal } from "react-dom";
import { useOutletContext } from "react-router-dom";
import type { LayoutOutletContext } from "@/components/pageLayout";
import HeaderNode from "@/components/layoutNodes/HeaderNode";
import showAchievementToast from "@/components/achievement/achivementToast";

interface LedgersContextType {                                                              
    fetchLedgerList: () => Promise<void>;
    fetchInvitationList: () => Promise<void>;
    fetchBadge: () => Promise<void>;
    invitationList: LedgersInvitationListItemData[] | undefined;
    invitationBadge: number;
}

export const LedgersContext = createContext<LedgersContextType | undefined>(undefined);

interface TransactionsContextType {                                                              
    fetchTransactionList: () => Promise<void>;
}

export const TransactionsContext = createContext<TransactionsContextType | undefined>(undefined);

const Ledgers = () => {
    // Mock data for Overview component
    const overviewData = {
        spent: 2000,
        left: 1000,
        monthly: 3000,
        daily: 100,
        percentUsed: 67,
        categories: ["Food", "Delivery", "Gym"],
        note: "Consider reviewing your upcoming expenses and see where you can save.",
        onSave: (newMonthly: number, newDaily: number) => {
        // console.log("Budget updated:", { newMonthly, newDaily });
        }
    };

    // Mock data for BudgetCard component
    const budgetItems = [
        { categoryName: "Food", budget: 500, spent: 300 },
        { categoryName: "Delivery", budget: 200, spent: 150 },
        { categoryName: "Gym", budget: 100, spent: 80 },
        { categoryName: "Shopping", budget: 300, spent: 250 },
        { categoryName: "Entertainment", budget: 200, spent: 180 }
    ];

    const handleBudgetSave = (index: number, newBudget: number) => {
        // console.log("Category budget updated:", { index, newBudget });
    };

    const [items, setItems] = useState<Transaction[]>([]);

    const fetchTransactionList = async() => {
        const data = await userAPI.getTransactionLog();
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
    }, []);

    const [openNewLedgerDialog, setOpenNewLedgerDialog] = useState(false);
    const [ledgerList, setLedgerList] = useState<LedgerListItem[]>();
    const [invitationList, setInvitationList] = useState<LedgersInvitationListItemData[]>();
    const [invitationBadge, setInvitationBadge] = useState(0);

    const fetchLedgerList = async() => {
        const data = await userAPI.getLedgerList();
        setLedgerList(data.ledgersList);
    }

    const fetchInvitationList = async () => {
        const invitationResponse = await userAPI.getLedgersInvitationList();
        setInvitationList(invitationResponse.invitations);
    }

    const fetchBadge = async () => {
        const unresponsedInvitationsCount = await userAPI.getLedgersInvitationBadge();
        setInvitationBadge(unresponsedInvitationsCount);
    }

    const contextValue = {
        fetchLedgerList,
        fetchInvitationList,
        fetchBadge,
        ledgerList,
        invitationList,
        invitationBadge
    };

    useEffect(()=> {
        fetchLedgerList();
    }, [])

    const { headerHost, middleHost, rightHost, setRightVisible, setShowSwitchClick } = useOutletContext<LayoutOutletContext>();

    const MiddleNode = (
        <Stack spaceY={4}>
            <LedgerList data={ledgerList} />
        </Stack>
    );

    const RightNode = (
        <Stack spaceY={4}>
            <OverviewCard {...overviewData} />
            <BudgetCard items={budgetItems} onSave={handleBudgetSave} />
            <TransactionTable items={items}/>
        </Stack>
    );

    const headerNode = (<HeaderNode middleTitle="Ledgers" middleSubtitle="Get an overview of your ledgers and manage sharing here. "
        OtherComponents={<LedgersInvitationButton />}
        onAddClick={() => setOpenNewLedgerDialog(true)} />
    )

    useEffect(() => {
        setRightVisible(true);
        setShowSwitchClick?.(false);
    }, [setRightVisible, setShowSwitchClick]);

    return (
        <LedgersContext.Provider value={contextValue}>
            <CreateLedgerDialog isOpen={openNewLedgerDialog} setIsOpen={setOpenNewLedgerDialog} />
            <TransactionsContext.Provider value={{fetchTransactionList}}>
                {headerHost && createPortal(headerNode, headerHost)}
                {middleHost && createPortal(MiddleNode, middleHost)}
                {rightHost  && createPortal(RightNode,  rightHost)}
            </TransactionsContext.Provider>
        </LedgersContext.Provider>
    );
};

export default Ledgers;