import { userAPI } from "@/service/api";
import { Button, Spinner } from "@chakra-ui/react";
import { useContext, useEffect, useState } from "react";
import { FaCheck } from "react-icons/fa6";
import { FaXmark } from "react-icons/fa6";
import { LedgersContext } from "@/pages/Ledgers";


type LedgersInvitationListItemData = {
    id?: number;
    inviter: string,
    ledgerName: string,
    inviteTime: string,
    permission: string,
    status: string
}

const LedgersInvitationListItem = ({ data }: { data: LedgersInvitationListItemData }) => {
    const [itemData, setItemData] = useState<LedgersInvitationListItemData>();
    const [isDataReady, setIsDataReady] = useState(false);
    const { fetchLedgerList, fetchInvitationList, fetchBadge } = useContext(LedgersContext)!;

    useEffect(() => {
        if (data) {
            setItemData(data);
            setIsDataReady(true);
        }
    }, [data]);

    const respond = async (isAccept: boolean, id?: number) => {
        if (id != undefined) {
            const newStatus = await userAPI.respondToLedgersInvitation(id, isAccept);
            setItemData(prev => {
                return {
                    ...prev!,
                    status: newStatus
                }
            })
            fetchLedgerList();
            fetchInvitationList();
            fetchBadge();
        } else {
            setItemData(prev => {
                return {
                    ...prev!,
                    status: isAccept ? 'ACTIVE' : 'DECLINED'
                }
            });
        }
    }

    if (!isDataReady) {
        return (
            <div className="w-full h-36 flex flex-col items-center justify-center bg-white">
                <Spinner size="lg" />
            </div>
        )
    }

    return (
        <div className="w-full h-fit flex justify-between gap-10 bg-white !p-4">
            <div className="flex flex-col items-start gap-3">
                <p className="!text-lg "><b className="!font-[Nunito] !bg-blue-200 rounded-xl !px-2">{itemData?.inviter}</b> has invited you to join in the collaboration of <b className="!font-[Nunito] !bg-yellow-200 rounded-xl !px-2">{itemData?.ledgerName}</b>, so that you can <b className={`!font-[Nunito] ${itemData?.permission == 'READONLY' ? 'bg-violet-200' : 'bg-lime-300'} !px-2 rounded-xl`}>{itemData?.permission == 'READONLY' ? 'read' : 'edit'}</b> the ledger. </p>
                <h1 className="!font-mono !text-md">invited on {itemData?.inviteTime}</h1>
            </div>

            {itemData?.status == "PENDING" ? (
                <div className="w-25 flex-shrink-0 flex flex-col items-center justify-center gap-3">
                    <Button w={"full"} colorPalette={"green"} variant={"surface"} onClick={() => respond(true, itemData.id)}>
                        <FaCheck />
                        Accept
                    </Button>

                    <Button w={"full"} colorPalette={"red"} variant={"surface"} onClick={() => respond(false, itemData.id)}>
                        <FaXmark />
                        Decline
                    </Button>
                </div>
            ) : (
                <>
                    <div className="w-25 flex-shrink-0 flex flex-col items-center justify-center opacity-60">
                        <h1>{itemData?.status == 'ACTIVE' ? 'Accepted' : `${itemData?.status.charAt(0).toUpperCase()}${itemData?.status.substring(1).toLocaleLowerCase()}`}</h1>
                    </div>
                </>
            )}

        </div>
    )
}

export default LedgersInvitationListItem;
export type { LedgersInvitationListItemData };