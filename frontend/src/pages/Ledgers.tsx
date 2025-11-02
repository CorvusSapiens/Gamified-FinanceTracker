import { EmptyState, Flex, Stack } from "@chakra-ui/react";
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
import { FaRegEye } from "react-icons/fa";
import InviteCollaboratorDialog from "./modal/InviteCollaborator/InviteCollaboratorDialog";
import LedgersCollaborators from "@/components/ledgersCollaborators/LedgersCollaborators";
import type { LedgerCollaborator } from "@/components/ledgersCollaborators/LedgersCollaborators";

interface LedgersContextType {
    fetchLedgerList: () => Promise<void>;
    fetchInvitationList: () => Promise<void>;
    fetchBadge: () => Promise<void>;
    invitationList: LedgersInvitationListItemData[] | undefined;
    invitationBadge: number;
    selectedLedger: LedgerListItem | undefined;
    setSelectedLedger: React.Dispatch<React.SetStateAction<LedgerListItem | undefined>>;
    openInviteUserDialog: boolean;
    setOpenInviteUserDialog: React.Dispatch<React.SetStateAction<boolean>>;
    fetchCurrentLedgerCollaborators: () => Promise<void>;
    currentLedgerCollaborators: LedgerCollaborator[] | undefined;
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

    const [selectedLedger, setSelectedLedger] = useState<LedgerListItem>();
    const [transactionLogItems, setTransactionLogItems] = useState<Transaction[]>([]);
    const [openNewLedgerDialog, setOpenNewLedgerDialog] = useState(false);
    const [openInviteUserDialog, setOpenInviteUserDialog] = useState(false);
    const [ledgerList, setLedgerList] = useState<LedgerListItem[]>();
    const [invitationList, setInvitationList] = useState<LedgersInvitationListItemData[]>();
    const [invitationBadge, setInvitationBadge] = useState(0);
    const [currentLedgerCollaborators, setCollaborators] = useState<LedgerCollaborator[]>();
    const [overview, setOverview] = useState<BudgetOverview | null>(null);
    const [categories, setCategories] = useState<CategoryBudget[]>([]);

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

    const fetchCurrentLedgerCollaborators = async () => {
        if (!selectedLedger) return;
        const data: LedgerCollaborator[] = await userAPI.fetchLedgerCollaboratorDetails(selectedLedger.id);
        setCollaborators(data);
    }

    const fetchBudgetData = async (ledgerId: number) => {
        try {
            const data = await userAPI.getBudget(ledgerId);
            // console.log(data.monthlyBudget ? Math.round((data.totalSpent / data.monthlyBudget) * 100) : 0);
            setOverview({
                spent: data.totalSpent,
                monthly: data.monthlyBudget,
                left: data.monthlyBudget - data.totalSpent,
                daily: Math.round(data.monthlyBudget / 30),
                percentUsed: data.monthlyBudget ? Math.round((data.totalSpent / data.monthlyBudget) * 100) : 0,
                categories: data.categories.map((c) => c.categoryName),
                note: "Consider reviewing your upcoming expenses and see where you can save.",
            });
            console.log(selectedLedger?.title, data);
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
        invitationBadge,
        selectedLedger,
        setSelectedLedger,
        openInviteUserDialog,
        setOpenInviteUserDialog,
        fetchCurrentLedgerCollaborators,
        currentLedgerCollaborators
    };


    const fetchTransactionList = async () => {
        if(!selectedLedger) return;
        const data = await userAPI.getTransactionLog(undefined, undefined, undefined, selectedLedger.id!);
        setTransactionLogItems(toUiTransactions(data));
    }

    const handleSaveOverview = async (newMonthly: number) => {
        if (!selectedLedger) return;
        try {
            await userAPI.updateBudget(selectedLedger.id!, newMonthly);
            await fetchBudgetData(selectedLedger.id!);
        } catch (err) {
            console.error("Failed to update budget:", err);
        }
    };

    const handleSaveCategory = async (categoryId: number, newBudget: number) => {
        if (!selectedLedger) return;
        try {
            await userAPI.updateCategoryBudget(selectedLedger.id!, categoryId, newBudget);
            await fetchBudgetData(selectedLedger.id!);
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
    }, [selectedLedger]);


    useEffect(() => {
        fetchLedgerList();
    }, [])

    useEffect(() => {
        if (!selectedLedger) return;
        fetchBudgetData(selectedLedger.id!);
    }, [selectedLedger]);

    const { headerHost, middleHost, rightHost, setRightVisible, setShowSwitchClick } = useOutletContext<LayoutOutletContext>();

    const MiddleNode = (
        <Stack spaceY={4}>
            <LedgerList data={ledgerList} />
        </Stack>
    );

    const RightNode = (
        <>
            {selectedLedger ? (
                <Stack id="LedgersRightContent" spaceY={4}>
                    {selectedLedger.isCollaborated && <LedgersCollaborators />}
                    {overview && (
                        <>
                            <OverviewCard 
                                color="grey"
                                key={selectedLedger.id}
                                spent={overview.spent}
                                left={overview.left}
                                monthly={overview.monthly}
                                daily={overview.daily}
                                percentUsed={overview.percentUsed}
                                categories={overview.categories}
                                note={overview.note}
                                onSave={handleSaveOverview}
                            />
                            <BudgetCard 
                                color="grey"
                                items={categories} 
                                onSave={handleSaveCategory} />
                        </>
                    )}
                    <TransactionTable 
                        color="grey"
                        items={transactionLogItems} />
                </Stack>
            ) : (
                <Flex id="EmptyState" flexDirection={"column"} justifyContent={"center"} placeItems={"center"} h={"full"}>
                    <div className="h-full flex flex-rol items-center justify-center gap-3 select-none">
                        <FaRegEye></FaRegEye>
                        <div className="mt-3 text-gray-700 font-medium">
                            Select a ledger to see transactions
                        </div>
                    </div>
                </Flex>
            )
            }
        </>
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
            {selectedLedger && <InviteCollaboratorDialog isOpen={openInviteUserDialog} setIsOpen={setOpenInviteUserDialog} ledgerId={selectedLedger.id!} />}
            <TransactionsContext.Provider value={{ fetchTransactionList }}>
                {headerHost && createPortal(headerNode, headerHost)}
                {middleHost && createPortal(MiddleNode, middleHost)}
                {rightHost && createPortal(RightNode, rightHost)}
            </TransactionsContext.Provider>
        </LedgersContext.Provider>
    );
};

export default Ledgers;