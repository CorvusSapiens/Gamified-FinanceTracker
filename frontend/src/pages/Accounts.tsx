import { Stack } from "@chakra-ui/react";
import AppLayout from "../components/pageLayout";
import CreateAccountDialog from "./modal/CreateAccount/CreateAccountDialog";
import { createContext, useEffect, useState } from "react"
import type { AccountListItem } from "@/components/accountsList/AccountsCard";
import { userAPI } from "@/service/api";
import AccountList from "@/components/accountsList/AccountsList";

interface AccountsContextType {                                                              
    fetchAccountList: () => Promise<void>;
}

export const AccountsContext = createContext<AccountsContextType | undefined>(undefined);

const Accounts = () => {

    const [openNewAccountDialog, setOpenNewAccountDialog] = useState(false);
    const [accountList, setAccountList] = useState<AccountListItem[]>();

    const fetchAccountList = async() => {
        const data = await userAPI.getAccountList();
        setAccountList(data.accountsList);
    }

    const contextValue = {
        fetchAccountList,
        AccountList
    };

    useEffect(()=> {
        fetchAccountList();
    }, [])

    return (
        <AccountsContext.Provider value={contextValue}>
            <CreateAccountDialog isOpen={openNewAccountDialog} setIsOpen={setOpenNewAccountDialog} />
            <AppLayout
                middleTitle="Accounts"
                middleSubtitle="Get an overview of your Accounts and manage sharing here."
                onAddClick={() => setOpenNewAccountDialog(true)}
                middle={
                    <Stack spaceY={4}>
                        <AccountList data={accountList} />
                    </Stack>
                }
                right={
                    <Stack spaceY={4}>

                    </Stack>
                }
            />
        </AccountsContext.Provider>
    );
};

export default Accounts;