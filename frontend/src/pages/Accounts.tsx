import { Stack } from "@chakra-ui/react";
// import AppLayout from "../components/pageLayout";
import CreateAccountDialog from "./modal/CreateAccount/CreateAccountDialog";
import { createContext, useEffect, useState } from "react"
import type { AccountListItem } from "@/components/accountsList/AccountsCard";
import { userAPI } from "@/service/api";
import AccountList from "@/components/accountsList/AccountsList";
import TransactionTable, { type Transaction, toUiTransactions } from "@/components/transactionLog/transactionLog";
import { FaRegEye } from "react-icons/fa";
import { createPortal } from "react-dom";
import { useOutletContext } from "react-router-dom";
import type { LayoutOutletContext } from "@/components/pageLayout";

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

    const { headerHost, middleHost, rightHost } = useOutletContext<LayoutOutletContext>();
    const middleTitle = "Accounts";
    const middleSubtitle = "Get an overview of your Accounts and manage sharing here.";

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
    const MiddleNode = (
        <Stack spaceY={4}>
        <AccountList
            data={accountList}
            selectedId={selectedAccountId}
            onSelect={(id) => setSelectedAccountId(id)}
        />
        </Stack>
    );
    const RightNode = (
        <Stack spaceY={4} h={"full"}>
            {selectedAccountId ?
                <TransactionTable items={items} color="grey" showNote={false}/>
                : (
                <div className="h-full flex flex-row items-center justify-center gap-3 select-none">
                    <FaRegEye></FaRegEye>
                    <div className="mt-3 text-gray-700 font-medium">
                        Select an account to see transactions
                    </div>
                </div>
            )}
        </Stack>
    );

    return (
        <AccountsContext.Provider value={contextValue}>
            <CreateAccountDialog isOpen={openNewAccountDialog} setIsOpen={setOpenNewAccountDialog} />
            {headerHost && createPortal(HeaderNode, headerHost)}
            {middleHost && createPortal(MiddleNode, middleHost)}
            {rightHost  && createPortal(RightNode,  rightHost)}
        </AccountsContext.Provider>
    );
};

export default Accounts;