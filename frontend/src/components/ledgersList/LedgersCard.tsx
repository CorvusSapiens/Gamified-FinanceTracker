import { userAPI } from "@/service/api";
import { Box, Button, Card, Menu, Flex, Float, HStack, Separator, Portal, Spinner } from "@chakra-ui/react";
import { useEffect, useState } from "react";
import { BsPeopleFill } from 'react-icons/bs';
import { IoEllipsisHorizontalSharp } from "react-icons/io5";
import { TbCircuitSwitchOpen } from "react-icons/tb";
import { TbCircuitSwitchClosed } from "react-icons/tb";



type LedgerListItem = {
    id?: number,
    title: string;
    amount: number;
    currency: string;
    expense: number;
    income: number;
    isOthersOwned: boolean;
    owner?: string;
    isCollaborated: boolean;
    collaborators?: string[];
    isActive: boolean;
}

const LedgersCard = ({ data, isSelected, onClick }: { data?: LedgerListItem, isSelected?:boolean, onClick?:()=>void }) => {
    const [isLoading, setIsLoading] = useState(false);
    const [cardData, setCardData] = useState<LedgerListItem>();

    useEffect(() => {
        setCardData(data);
        setIsLoading(false);
    }, [data]);

    const toggleActivation = async(id?: number) => {
        if (id) {
            const state = await userAPI.toggleLedgerActivation(id);
            setCardData(prev => {
                return {
                    ...prev!,
                    isActive: state
                }
            });
        } else {
            setCardData(prev => {
                return {
                    ...prev!,
                    isActive: !prev!.isActive
                }
            });
        }
    }

    if (isLoading) {
        return (
            <Card.Root flexDirection={"row"}>
                <Card.Body pb={9} >
                    <Flex className="h-53" justify={"center"} alignItems={"center"}>
                        <Spinner size={"xl"} />
                    </Flex>
                </Card.Body>
            </Card.Root>

        )
    }

    return (
        <Card.Root flexDirection="row" overflow="hidden" className="select-none relative" onClick={onClick}>
            {isSelected && <div className="absolute h-full w-full rounded-[5px] !border-2 !border-sky-200 drop-shadow-sm !drop-shadow-blue-600 z-10"/>}
            <HStack w={"full"}>
                <Box w="full">
                    <>
                        <Card.Header>
                            <Card.Title>
                                <HStack>
                                    {cardData?.title ?? 'Ledger Name'}
                                    {
                                        !cardData?.isActive ?
                                            (
                                                <div className="bg-gray-300 !px-2 rounded-md !text-sm !font-normal">
                                                    <h1>Deactivated</h1>
                                                </div>
                                            )
                                            : (<></>)
                                    }
                                </HStack>
                            </Card.Title>
                        </Card.Header>
                        <Card.Body pl={8} pr={2} pb={9}>
                            <div className="relative bg-gradient-to-br from-gray-50 to-gray-100 shadow-xl w-full h-40 rounded-2xl flex gap-2 outline-1 outline-blue-100/30">
                                <div className="h-full absolute w-7 flex flex-col justify-between !py-4 -left-2">
                                    {[...Array.from({ length: 5 })].map((_,index) => (
                                        <div className={`w-5 h-1 ${cardData?.isActive ? 'bg-rose-800' : 'bg-gray-600'} rounded-full inset-shadow-white inset-shadow-sm/50 shadow-xs/50`} key={index}></div>
                                    ))}
                                </div>
                                <div className="h-full w-5 flex flex-col justify-between !pl-2 !py-3 flex-shrink-0">
                                    {[...Array.from({ length: 5 })].map((_,index) => (
                                        <div className="w-3 h-3 bg-white rounded-full inset-shadow-sm/40" key={index}></div>
                                    ))}
                                </div>
                                <div className="w-full h-full flex flex-col justify-between !pr-4 !pt-4 !pb-4">
                                    {[...Array.from({ length: 5 })].map((_,index) => (
                                        <div className={`w-full h-[1px] ${cardData?.isActive ? 'bg-blue-900' : 'bg-gray-900'} opacity-30`} key={index}></div>
                                    ))}
                                </div>

                                <div className="absolute flex flex-col top-5 left-8 opacity-60">
                                    <h1 className="!font-[Nunito] !font-semibold !text-2xl text-black">Balance</h1>
                                    <div className="flex gap-1 items-baseline">
                                        <h1 className={`!font-[Nunito] !font-bold !text-lg ${cardData?.isActive ? 'text-blue-900' : 'text-gray-900'}`}>{cardData?.currency ?? 'AU$'}</h1>
                                        <h1 className={`!font-[Nunito] !font-semibold !text-2xl ${cardData?.isActive ? 'text-blue-900' : 'text-gray-900'}`}>{cardData?.amount ?? 0}</h1>
                                    </div>
                                </div>

                                {cardData?.isCollaborated ?
                                    (
                                        <div className={`absolute right-2 bottom-2 w-fit h-fit rounded-full ${cardData?.isActive ? 'bg-amber-500' : 'bg-gray-400'} shadow-sm/20 flex !py-1 !px-3 text-white items-center gap-2 !border-2 !border-white/20`}>
                                            <BsPeopleFill />
                                            <div className="flex flex-col items-end">
                                                {cardData.isOthersOwned ? (
                                                    <>
                                                        <span className="!text-xs !-mb-1">Owned by</span>
                                                        <span className="!text-sm !font-semibold">
                                                            {cardData.owner}
                                                        </span>
                                                    </>
                                                )
                                                    :
                                                    (
                                                        <>
                                                            <span className="!text-xs !-mb-1">{cardData.collaborators && cardData.collaborators?.length > 0 ? 'Collaborating with' : 'Collaborated'}</span>
                                                            <span className="!text-sm !font-semibold">
                                                                {`${cardData?.collaborators?.[0] ?? ''} ${cardData?.collaborators && cardData.collaborators.length > 1
                                                                    ? `and other ${cardData.collaborators.length - 1} user${cardData.collaborators.length - 1 > 1 ? 's' : ''}`
                                                                    : ''
                                                                    }`}
                                                            </span>
                                                        </>
                                                    )
                                                }
                                            </div>
                                        </div>
                                    ) : (<></>)}
                            </div>
                        </Card.Body>
                    </>
                </Box>
                <Box height={"full"} py={5} px={3}>
                    <Separator orientation={"vertical"} height={"full"} />
                </Box>
                <Box position="relative" p={5}>
                    {!cardData?.isOthersOwned ? (<Float offsetX={5} offsetY={-7}>
                        <Menu.Root>
                            <Menu.Trigger asChild>
                                <Button variant={"surface"} rounded={"full"} p={2} w={3} h={3} gap={0} minW={0} minH={0}>
                                    <IoEllipsisHorizontalSharp className="!w-3 !h-3 !p-0 !m-0" />
                                </Button>
                            </Menu.Trigger>
                            <Portal>
                                <Menu.Positioner>
                                    <Menu.Content>
                                        <Menu.Item value="toggle-activation" onSelect={() => toggleActivation(cardData?.id)}>
                                            {!isLoading ? (<>
                                                {cardData?.isActive ? (<TbCircuitSwitchOpen />) : (<TbCircuitSwitchClosed />)}
                                                <Box flex={1}>{cardData?.isActive ? 'Deactivate' : 'Activate'}</Box>
                                            </>) : (<Spinner />)}
                                        </Menu.Item>
                                    </Menu.Content>
                                </Menu.Positioner>
                            </Portal>
                        </Menu.Root>
                    </Float>) : (<></>)}

                    <Flex direction={"column"} justifyContent={"end"} gap={5}>
                        <div className="flex flex-col items-end">
                            <div className={`flex gap-1 items-baseline !font-[Nunito] !font-bold ${cardData?.isActive ? 'text-sky-600' : 'text-gray-500'}`}>
                                <span className="!text-xl">{cardData?.currency ?? 'AU$'}</span>
                                <span className="!text-4xl">{cardData?.expense ?? 0}</span>
                            </div>
                            <span className="!text-sm !mr-1 !-mt-1 !font-light">Expense</span>
                        </div>

                        <div className="flex flex-col items-end">
                            <div className={`flex gap-1 items-baseline !font-[Nunito] !font-bold ${cardData?.isActive ? 'text-green-600' : 'text-gray-500'}`}>
                                <span className="!text-md">{cardData?.currency ?? 'AU$'}</span>
                                <span className="!text-2xl">{cardData?.income ?? 0}</span>
                            </div>
                            <span className="!text-sm !mr-1 !-mt-1 !font-light">Income</span>
                        </div>
                    </Flex>
                </Box>
            </HStack >
        </Card.Root >
    );
}

export default LedgersCard;
export type { LedgerListItem };