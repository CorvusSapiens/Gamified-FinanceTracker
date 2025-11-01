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
import { useCurrentLedger } from "@/service/currentLedgerContext";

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
    categoryId: number;
    categoryName: string;
    budget: number;
    spent: number;
}

export const TransactionsContext = createContext<TransactionsContextType | undefined>(undefined);

const Ledgers = () => {

    const [items, setItems] = useState<Transaction[]>([]);
    const [openNewLedgerDialog, setOpenNewLedgerDialog] = useState(false);
    const [ledgerList, setLedgerList] = useState<LedgerListItem[]>();
    const [invitationList, setInvitationList] = useState<LedgersInvitationListItemData[]>();
    const [invitationBadge, setInvitationBadge] = useState(0);
    const [overview, setOverview] = useState<BudgetOverview | null>(null);
    const [categories, setCategories] = useState<CategoryBudget[]>([]);
    const { currentLedgerId } = useCurrentLedger();

    const fetchLedgerList = async () => {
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


    const contextValue = {
        fetchLedgerList,
        fetchInvitationList,
        fetchBadge,
        ledgerList,
        invitationList,
        invitationBadge
    };


    const fetchTransactionList = async () => {
        const data = await userAPI.getTransactionLog();
        setItems(toUiTransactions(data));
    }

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


    useEffect(() => {
        fetchLedgerList();
    }, [])

    useEffect(() => {
        if (!currentLedgerId) return;
    }, [currentLedgerId]);

    useEffect(() => {
        if (currentLedgerId !== null) {
            fetchBudgetData(currentLedgerId);
        }
    }, [currentLedgerId]);

    const { headerHost, middleHost, rightHost, setRightVisible, setShowSwitchClick } = useOutletContext<LayoutOutletContext>();

    const MiddleNode = (
        <Stack spaceY={4}>
            <LedgerList data={ledgerList} />
        </Stack>
    );

    const RightNode = (
        <Stack spaceY={4}>
            {overview && (
                <>
                    <OverviewCard
                        spent={overview.spent}
                        left={overview.left}
                        monthly={overview.monthly}
                        daily={overview.daily}
                        percentUsed={overview.percentUsed}
                        categories={overview.categories}
                        note={overview.note}
                        onSave={handleSaveOverview}
                    />
                    <BudgetCard items={categories} onSave={handleSaveCategory} />
                </>
            )}
            <TransactionTable items={items} />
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
            <TransactionsContext.Provider value={{ fetchTransactionList }}>
                {headerHost && createPortal(headerNode, headerHost)}
                {middleHost && createPortal(MiddleNode, middleHost)}
                {rightHost && createPortal(RightNode, rightHost)}
            </TransactionsContext.Provider>
        </LedgersContext.Provider>
    );
};

export default Ledgers;