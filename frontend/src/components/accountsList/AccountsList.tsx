import { useState, useEffect } from "react"
import type { AccountListItem } from "./AccountsCard"
import { Spinner, Stack } from "@chakra-ui/react";
import AccountsCard from "./AccountsCard";

const AccountList = ({data}:{data?:AccountListItem[]}) => {
    const [AccountList, setAccountList] = useState<AccountListItem[]>();
    const [isDataReady, setIsDataReady] = useState(false);

    useEffect(()=> {
        if(data) {
             setAccountList(data);
             setIsDataReady(true);
        }
    }, [data]);

    if(!isDataReady) {
        return (
            <div className="w-full h-full flex flex-col items-center justify-center">
                <Spinner size={"xl"} />
            </div>
        )
    }

    return (
        <Stack pb={6}>
            {
                AccountList?.map((item) => (
                    <AccountsCard data={item} key={item.id}/>
                ))
            }
        </Stack>
    )
}

export default AccountList;