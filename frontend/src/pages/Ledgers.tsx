import { Stack } from "@chakra-ui/react";
import AppLayout from "../components/pageLayout";
import CreateLedgerDialog from "./modal/CreateLedger/CreateLedgerDialog";
import { useEffect, useState } from "react"
import type { LedgerListItem } from "@/components/ledgersList/LedgersCard";
import { userAPI } from "@/service/api";
import LedgerList from "@/components/ledgersList/LedgersList";

const Ledgers = () => {

    const [openNewLedgerDialog, setOpenNewLedgerDialog] = useState(false);
    const [ledgerList, setLedgerList] = useState<LedgerListItem[]>();

    const fetchLedgerList = async() => {
        const data = await userAPI.getLedgerList();
        setLedgerList(data.ledgersList);
    }

    useEffect(()=> {
        fetchLedgerList();
    }, [])

    return (
        <>
            <CreateLedgerDialog isOpen={openNewLedgerDialog} setIsOpen={setOpenNewLedgerDialog} />
            <AppLayout
                middleTitle="Ledgers"
                middleSubtitle="Get an overview of your ledgers and manage sharing here."
                onAddClick={() => setOpenNewLedgerDialog(true)}
                middle={
                    <Stack spaceY={4}>
                        <LedgerList data={ledgerList} />
                    </Stack>
                }
                right={
                    <Stack spaceY={4}>

                    </Stack>
                }
            />
        </>
    );
};

export default Ledgers;