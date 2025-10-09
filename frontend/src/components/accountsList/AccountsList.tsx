import { useState, useEffect } from "react"
import type { AccountListItem } from "./AccountsCard"
import { Spinner, Stack } from "@chakra-ui/react";
import AccountsCard from "./AccountsCard";

type AccountListProps = {
  data?: AccountListItem[];
  selectedId?: number;
  onSelect: (id: number) => void;
};

const AccountList = ({ data, selectedId, onSelect }: AccountListProps) => {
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
                    <AccountsCard 
                        data={item} 
                        key={item.id} 
                        isActive={selectedId === item.id}
                        onClick={() => onSelect(item.id)}
                    />
                ))
            }
        </Stack>
    )
}

export default AccountList;