import { useEffect, useState } from "react";
import LedgersInvitationListItem from "./LedgersInvitationListItem";
import type { LedgersInvitationListItemData } from "./LedgersInvitationListItem";
import { EmptyState, Spinner, Stack, StackSeparator, VStack } from "@chakra-ui/react";
import { BsMailbox } from "react-icons/bs";

const LedgersInvitationList = ({ data }: { data: LedgersInvitationListItemData[] }) => {
    const [isDataReady, setIsDataReady] = useState(false);
    useEffect(() => {
        if (data) {
            setIsDataReady(true);
        }
    })

    if (!isDataReady) {
        return (
            <div className="w-full h-full bg-white !p-2 flex flex-col items-center justify-center">
                <Spinner size={"lg"} />
            </div>
        )
    }

    if (data.length == 0) {
        return (
            <EmptyState.Root>
                <EmptyState.Content>
                    <EmptyState.Indicator>
                        <BsMailbox />
                    </EmptyState.Indicator>
                    <EmptyState.Title>
                        No Collaboration Invitation
                    </EmptyState.Title>
                </EmptyState.Content>
            </EmptyState.Root>
        )
    }

    return (
        <div className="w-full h-full bg-white !p-2">
            <Stack separator={<StackSeparator />} gap={5}>
                {data.map((item) => (<LedgersInvitationListItem data={item} key={item.id}/>))}
            </Stack>
        </div>
    )
}

export default LedgersInvitationList;