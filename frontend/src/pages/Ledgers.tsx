import { Stack } from "@chakra-ui/react";
import AppLayout from "../components/pageLayout";
import CreateLedgerDialog from "./modal/CreateLedger/CreateLedgerDialog";
import { createContext, useEffect, useState } from "react"
import type { LedgerListItem } from "@/components/ledgersList/LedgersCard";
import { userAPI } from "@/service/api";
import LedgerList from "@/components/ledgersList/LedgersList";
import LedgersInvitationButton from "@/components/ledgersInvitation/LedgersInvitationButton";
import type { LedgersInvitationListItemData } from "@/components/ledgersInvitation/LedgersInvitationListItem";

interface LedgersContextType {                                                              
    fetchLedgerList: () => Promise<void>;
    fetchInvitationList: () => Promise<void>;
    fetchBadge: () => Promise<void>;
    invitationList: LedgersInvitationListItemData[] | undefined;
    invitationBadge: number;
}

export const LedgersContext = createContext<LedgersContextType | undefined>(undefined);

const Ledgers = () => {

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

                    </Stack>
                }
            />
        </LedgersContext.Provider>
    );
};

export default Ledgers;