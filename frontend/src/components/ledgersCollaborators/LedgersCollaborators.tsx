import { userAPI } from "@/service/api";
import { Avatar, AvatarGroup, Button, CloseButton, Dialog, Portal, Separator, Spinner, Stack, Table } from "@chakra-ui/react";
import { useEffect, useState, useContext } from "react";
import { LedgersContext } from "@/pages/Ledgers";
import { FaCaretDown, FaCaretUp, FaRegTrashAlt } from 'react-icons/fa';
import { FaArrowRotateLeft } from 'react-icons/fa6';
import { FaPlus } from 'react-icons/fa';
import { LuPencil, LuPencilOff } from 'react-icons/lu';

type LedgerCollaborator = {
    avatarUrl?: string;
    username: string;
    permission: string;
    invitationStatus: string;
    manageable: boolean;
}

const RevokeInvitationConfirmDialog = ({ ledgerId, username, isOpen, setOpen }: { ledgerId?: number, username?: string, isOpen: boolean, setOpen: React.Dispatch<React.SetStateAction<boolean>>}) => {
    const { fetchCurrentLedgerCollaborators } = useContext(LedgersContext)!;
    const revoke = async () => {
        if (!ledgerId || !username) return;
        const data = await userAPI.modifyCollaborationEntry(ledgerId, username, { operation: "REVOKE", permission: 0 });
        fetchCurrentLedgerCollaborators();
        setOpen(false);
    }

    return (
        <Dialog.Root role="alertdialog" open={isOpen}>
            <Portal>
                <Dialog.Backdrop />
                <Dialog.Positioner>
                    <Dialog.Content>
                        <Dialog.Header>
                            <Dialog.Title>Are you sure? </Dialog.Title>
                        </Dialog.Header>
                        <Dialog.Body>
                            <p>
                                This operation will revoke the collaborator invitation. Are you sure to proceed?
                            </p>
                        </Dialog.Body>
                        <Dialog.Footer>
                            <Dialog.ActionTrigger asChild>
                                <Button variant="outline" onClick={()=>setOpen(false)}>Cancel</Button>
                            </Dialog.ActionTrigger>
                            <Button colorPalette="red" onClick={() => revoke()}>Revoke</Button>
                        </Dialog.Footer>
                        <Dialog.CloseTrigger asChild>
                            <CloseButton size="sm" onClick={()=>setOpen(false)}/>
                        </Dialog.CloseTrigger>
                    </Dialog.Content>
                </Dialog.Positioner>
            </Portal>
        </Dialog.Root>
    )
}

const LedgersCollaborators = ({ mockdata }: { mockdata?: LedgerCollaborator[] }) => {
    const [collaborators, setCollaborators] = useState<LedgerCollaborator[]>();
    const [activeCollaborators, setActiveCollaborators] = useState<LedgerCollaborator[]>();
    const [isFolded, setFolded] = useState(true);
    const { currentLedgerCollaborators, setOpenInviteUserDialog, fetchCurrentLedgerCollaborators, selectedLedger } = useContext(LedgersContext)!;
    const [isDataReady, setDataReady] = useState(false);
    const [selectedUsername, setSelectedUsername] = useState<string>();
    const [openRevokeDialog, setOpenRevokeDialog] = useState(false);

    useEffect(() => {
        if (!mockdata) fetchCurrentLedgerCollaborators();
    }, [selectedLedger])

    // useEffect(()=>{
    //     if(currentLedgerCollaborators) {
    //         setDataReady(true);
    //     }
    // },[currentLedgerCollaborators]);

    useEffect(() => {
        if (!mockdata && currentLedgerCollaborators) {
            setCollaborators(currentLedgerCollaborators);
            setActiveCollaborators(currentLedgerCollaborators!.filter(item => item.invitationStatus === "ACTIVE" || item.invitationStatus === ""));
            setDataReady(true);
        } else if (mockdata) {
            setCollaborators(mockdata);
            setActiveCollaborators(mockdata!.filter(item => item.invitationStatus === "ACTIVE" || item.invitationStatus === ""));
            setDataReady(true);
        }
    }, [mockdata, currentLedgerCollaborators])

    const callRevokeConfirmDialog = (username?: string) => {
        setSelectedUsername(username);
        setOpenRevokeDialog(true);
    }

    const togglePermission = async(currentPermission: string, username?: string) => {
        if(!selectedLedger || !username) return;
        const data = await userAPI.modifyCollaborationEntry(selectedLedger.id, username, {operation: "SET", permission: currentPermission === "READONLY" ? 1 : 0});
        fetchCurrentLedgerCollaborators();
    }

    const retryInvitation = async(username?:string) => {
        if(!selectedLedger || !username) return;
        const data = await userAPI.modifyCollaborationEntry(selectedLedger.id, username, {operation: "RETRY", permission: 0});
        fetchCurrentLedgerCollaborators();
    }

    if (!isDataReady) {
        return (
            <div className="rounded-xl flex flex-col bg-gray-100 !p-3 items-center justify-center">
                <Spinner />
            </div>
        )
    }


    return (
        <>
            <div className="rounded-xl flex flex-col bg-gray-100 overflow-clip">
                {
                    isFolded ?
                        (
                            <>
                                <div className="flex flex-col !p-3">
                                    <h1 className="!pb-2 !px-1 !font-[450]">
                                        Active Collaborators
                                    </h1>
                                    <div className="w-full">
                                        <AvatarGroup stacking={"first-on-top"} size={"lg"}>
                                            {activeCollaborators?.slice(0, 5).map((item, index) => (
                                                <Avatar.Root key={index}>
                                                    <Avatar.Fallback name={item.username} />
                                                    <Avatar.Image src={item.avatarUrl} />
                                                </Avatar.Root>
                                            ))}
                                            {
                                                (activeCollaborators != undefined && activeCollaborators?.length > 5) && (
                                                    <Avatar.Root>
                                                        <Avatar.Fallback name={`+${activeCollaborators!.length - 5}`} />
                                                    </Avatar.Root>
                                                )
                                            }
                                        </AvatarGroup>
                                    </div>
                                </div>
                            </>
                        ) : (
                            <Stack spaceY={0}>
                                <RevokeInvitationConfirmDialog ledgerId={selectedLedger} username={selectedUsername} isOpen={openRevokeDialog} setOpen={setOpenRevokeDialog} />
                                <Table.Root backgroundColor={"transparent"} size={"sm"} m={2} mb={0}>
                                    <Table.Header>
                                        <Table.Row backgroundColor={"transparent"}>
                                            <Table.ColumnHeader>User</Table.ColumnHeader>
                                            <Table.ColumnHeader textAlign={"center"}>Permission</Table.ColumnHeader>
                                            <Table.ColumnHeader textAlign={"center"}>Status</Table.ColumnHeader>
                                            {collaborators![0].permission === "Owner" && <Table.ColumnHeader className="!w-30" textAlign={"center"}>Operation</Table.ColumnHeader>}
                                        </Table.Row>
                                    </Table.Header>
                                    <Table.Body>
                                        {collaborators?.map((item, index) => (
                                            <Table.Row key={index} backgroundColor={"transparent"}>
                                                <Table.Cell>
                                                    <div className="flex items-center gap-2">
                                                        <Avatar.Root size={"sm"}>
                                                            <Avatar.Fallback name={item.username} />
                                                            <Avatar.Image src={item.avatarUrl} />
                                                        </Avatar.Root>
                                                        {item.username}
                                                    </div>
                                                </Table.Cell>
                                                <Table.Cell textAlign={"center"}>
                                                    {item.permission}
                                                </Table.Cell>
                                                <Table.Cell textAlign={"center"}>
                                                    {item.invitationStatus}
                                                </Table.Cell>
                                                <Table.Cell w="fit" className="!mr-2" textAlign={"end"}>
                                                    {
                                                        item.manageable &&
                                                        (
                                                            <div className="flex gap-1 justify-center">
                                                                {
                                                                    item.invitationStatus === "DECLINE" &&
                                                                    <Button rounded={"full"} className="w-4" variant={"surface"} colorPalette={"teal"}
                                                                    onClick={() => retryInvitation(item.username)}>
                                                                        <FaArrowRotateLeft className="!w-4 !h-4" />
                                                                    </Button>
                                                                }

                                                                {
                                                                    item.invitationStatus === "ACTIVE" &&
                                                                    <Button rounded={"full"} className="w-4" variant={"surface"} colorPalette={"blue"}
                                                                    onClick={() => togglePermission(item.permission, item.username)}>
                                                                        {item.permission === "READONLY" ? <LuPencil className="!w-4 !h-4" /> : <LuPencilOff className="!w-4 !h-4" />}
                                                                    </Button>
                                                                }

                                                                <Button rounded={"full"} className={item.invitationStatus !== "PENDING" ? "w-4" : "w-20"} variant={"surface"} colorPalette={"red"}
                                                                    onClick={() => callRevokeConfirmDialog(item.username)}>
                                                                    <FaRegTrashAlt className="!w-4 !h-4 text-red-600" />
                                                                </Button>
                                                            </div>
                                                        )
                                                    }
                                                </Table.Cell>
                                            </Table.Row>
                                        ))}
                                    </Table.Body>
                                </Table.Root>
                                {
                                    collaborators![0].permission === "Owner" &&
                                    (
                                        <div className="w-full h-10 flex justify-center items-center hover:bg-gray-900/5 active:bg-gray-900/10 !mt-0 transition-all duration-100 gap-3 !font-medium select-none"
                                            onClick={() => setOpenInviteUserDialog(true)}>
                                            <FaPlus />
                                            Invite New Collaborators
                                        </div>
                                    )
                                }
                            </Stack>
                        )
                }
                {isFolded && (<Separator className={`!px-2 ${isFolded ? '!mt-2' : ''}`} />)}
                <div className="w-full flex justify-center items-center !py-2 hover:bg-gray-900/5 transition-all duration-100" onClick={() => setFolded(!isFolded)}>
                    {isFolded ? <FaCaretDown /> : <FaCaretUp />}
                </div>
            </div>
        </>
    )
}

export default LedgersCollaborators;
export type { LedgerCollaborator };