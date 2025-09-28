import { FaRegEnvelope } from "react-icons/fa6";
import { useState, useEffect, useContext } from 'react';
import type { LedgersInvitationListItemData } from "./LedgersInvitationListItem";
import LedgersInvitationList from "./LedgersInvitationList";
import { Box, Popover, Button, Spinner, Float, Portal } from "@chakra-ui/react";
import { userAPI } from "@/service/api";
import { LedgersContext } from "@/pages/Ledgers";

const LedgersInvitationButton = () => {
    const [isDataReady, setIsDataReady] = useState(false);
    const { invitationList, invitationBadge, fetchBadge, fetchInvitationList } = useContext(LedgersContext)!;

    const fetchData = async () => {
        await fetchInvitationList();
        setIsDataReady(true);
    }

    useEffect(() => {
        fetchBadge();
    }, [])

    return (
        <Popover.Root size={"xs"}>
            <Popover.Trigger asChild>
                <Box position={"relative"}>
                    <Button variant="surface" p={2} rounded={"full"} onClick={fetchData}>
                        <FaRegEnvelope />
                        {
                            invitationBadge > 0 ?
                                (<Float offset={1}>
                                    <div className="!p-0 !px-1 min-w-4 rounded-full bg-red-500 !text-white !text-xs select-none">
                                        {invitationBadge}
                                    </div>
                                </Float>)
                                : (<></>)}
                    </Button>
                </Box>
            </Popover.Trigger>
            <Portal>
            <Popover.Positioner>
                <Popover.Content maxW={"full"} minW={500}>
                    <Popover.Arrow />
                    <Popover.Body>
                        {
                            isDataReady ?
                                (
                                    <LedgersInvitationList data={invitationList!} />
                                ) :
                                (
                                    <Spinner size={"lg"} />
                                )
                        }
                    </Popover.Body>
                </Popover.Content>
            </Popover.Positioner>
            </Portal>
        </Popover.Root>
    )
}

export default LedgersInvitationButton;