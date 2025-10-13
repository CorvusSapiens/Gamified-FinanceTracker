import { Stack } from "@chakra-ui/react";
import AppLayout from "../components/pageLayout";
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
        console.log("Budget updated:", { newMonthly, newDaily });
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
        console.log("Category budget updated:", { index, newBudget });
    };

    const [items, setItems] = useState<Transaction[]>([]);

    const fetchTransactionList = async() => {
        const data = await userAPI.getTransactionLog(begin, end);
        setItems(toUiTransactions(data));
    }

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

    return (
        <LedgersContext.Provider value={contextValue}>
            <CreateLedgerDialog isOpen={openNewLedgerDialog} setIsOpen={setOpenNewLedgerDialog} />
            <TransactionsContext.Provider value={{fetchTransactionList}}>
                <AppLayout
                    middleTitle="Ledgers"
                    middleSubtitle="Get an overview of your ledgers and manage sharing here."
                    OtherComponents={<LedgersInvitationButton />}
                    onAddClick={() => setOpenNewLedgerDialog(true)}
                    middle={
                        <Stack spaceY={4}>
                            <LedgerList data={ledgerList} />
                        </Stack>
                    }
                    right={
                        <Stack spaceY={4}>
                            <OverviewCard {...overviewData} />
                            <BudgetCard items={budgetItems} onSave={handleBudgetSave} />
                            <TransactionTable items={items}/>
                        </Stack>
                    }
                />
            </TransactionsContext.Provider>
        </LedgersContext.Provider>
    );
};

export default Ledgers;