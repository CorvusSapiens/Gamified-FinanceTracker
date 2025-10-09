import { Stack } from "@chakra-ui/react";
import AppLayout from "../components/pageLayout";
import CreateAccountDialog from "./modal/CreateAccount/CreateAccountDialog";
import { createContext, useEffect, useState } from "react"
import type { AccountListItem } from "@/components/accountsList/AccountsCard";
import { userAPI } from "@/service/api";
import AccountList from "@/components/accountsList/AccountsList";
import TransactionTable, { toUiTransactions } from "@/components/transactionLog/transactionLog";
import { FaRegEye } from "react-icons/fa";

interface AccountsContextType {                                                              
    fetchAccountList: () => Promise<void>;
}

export const AccountsContext = createContext<AccountsContextType | undefined>(undefined);

const Accounts = () => {

    const [openNewAccountDialog, setOpenNewAccountDialog] = useState(false);
    const [accountList, setAccountList] = useState<AccountListItem[]>();
    const [selectedAccountId, setSelectedAccountId] = useState<number>();
    const [items, setItems] = useState<Transaction[]>([]);

    const fetchAccountList = async() => {
        const data = await userAPI.getAccountList();
        setAccountList(data.accountsList);
    }

    const contextValue = {
        fetchAccountList,
        selectedAccountId,
        setSelectedAccountId,
    };

    useEffect(()=> {
        fetchAccountList();
    }, [])

    useEffect(() => {
        async function getActTransactionLogList() {
        if (!selectedAccountId) return;
        const data = await userAPI.getTransactionLog(undefined, undefined, selectedAccountId);
        setItems(toUiTransactions(data));
        }
        getActTransactionLogList();
    }, [selectedAccountId]);

    return (
        <AccountsContext.Provider value={contextValue}>
            <CreateAccountDialog isOpen={openNewAccountDialog} setIsOpen={setOpenNewAccountDialog} />
            <AppLayout
                middleTitle="Accounts"
                middleSubtitle="Get an overview of your Accounts and manage sharing here."
                onAddClick={() => setOpenNewAccountDialog(true)}
                middle={
                    <Stack spaceY={4}>
                        <AccountList 
                            data={accountList} 
                            selectedId={selectedAccountId} 
                            onSelect={(id) => setSelectedAccountId(id)}
                        />
                    </Stack>
                }
                right={
                    <Stack spaceY={4} h={"full"}>
                        {selectedAccountId ?
                            <TransactionTable items={items} color="grey" showNote={false}/>
                            : (
                            <div className="h-full flex flex-row items-center justify-center gap-3 select-none">
                                <FaRegEye></FaRegEye>
                                <div className="mt-3 text-gray-700 font-medium">
                                    Select an account to see transactions
                                </div>
                            </div>)}
                    </Stack>
                }
            />
        </AccountsContext.Provider>
    );
};

export default Accounts;