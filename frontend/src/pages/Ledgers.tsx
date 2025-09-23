import { Stack } from "@chakra-ui/react";
import AppLayout from "../components/pageLayout";
import CreateLedgerDialog from "./modal/CreateLedger/CreateLedgerDialog";
import { useState } from "react"

const Ledgers = () => {

    const [openNewLedgerDialog, setOpenNewLedgerDialog] = useState(false);


    return (
        <>
            <CreateLedgerDialog isOpen={openNewLedgerDialog} setIsOpen={setOpenNewLedgerDialog} />
            <AppLayout
                middleTitle="Ledgers"
                middleSubtitle="Get an overview of your ledgers and manage sharing here."
                onAddClick={() => setOpenNewLedgerDialog(true)}
                middle={
                    <Stack spaceY={4}>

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