import { userAPI } from "@/service/api"
import { useState, useEffect } from "react"
import type { LedgerListItem } from "./LedgersCard"
import { Spinner, Stack } from "@chakra-ui/react";
import LedgersCard from "./LedgersCard";

const LedgerList = ({data}:{data?:LedgerListItem[]}) => {
    const [ledgerList, setLedgetList] = useState<LedgerListItem[]>();
    const [isDataReady, setIsDataReady] = useState(false);

    useEffect(()=> {
        if(data) {
             setLedgetList(data);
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
                ledgerList?.map((item) => (
                    <LedgersCard data={item} key={item.id}/>
                ))
            }
        </Stack>
    )
}

export default LedgerList;