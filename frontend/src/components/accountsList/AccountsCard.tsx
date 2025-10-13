import { userAPI } from "@/service/api";
import { Box, Button, Card, Menu, Flex, Float, HStack, Separator, Portal, Spinner } from "@chakra-ui/react";
import { useEffect, useState } from "react";
import { IoEllipsisHorizontalSharp } from "react-icons/io5";
import { TbCircuitSwitchOpen } from "react-icons/tb";
import { TbCircuitSwitchClosed } from "react-icons/tb";

type AccountListItem = {
    id: number,
    title: string;
    amount: number;
    currency: string;
    expense: number;
    income: number;
    isCard: boolean;
    cardNum?: string;
    imgUrl?: string;
    isActive: boolean;
}

const AccountsCard = ({ data, isActive, onClick }: { data?: AccountListItem, isActive?: boolean, onClick?: () => void }) => { 
    const [isLoading, setIsLoading] = useState(false);
    const [cardData, setCardData] = useState<AccountListItem>();

    useEffect(() => {
        setCardData(data);
        setIsLoading(false);
    }, [data]);

    const toggleActivation = async(id?: number) => {
        if (id) {
            const state = await userAPI.toggleAccountActivation(id);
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
        <Card.Root flexDirection="row" overflow="hidden" 
            bg={isActive ? "blue.50" : ""}
            _hover={{ bg: isActive ? "blue.100" : "gray.50" }}
            onClick={onClick}
        >
            <HStack w={"full"}>
                <Box w="full">
                    <>
                        <Card.Header>
                            <Card.Title>
                                <HStack>
                                    {cardData?.title ?? 'Account Name'}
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
                            <div className={["relative w-full h-40 rounded-2xl shadow-xl overflow-hidden", "bg-gradient-to-br from-sky-200 to-indigo-300",].join(" ")}>
                                {cardData?.imgUrl? (
                                    <img
                                    src={cardData.imgUrl}
                                    // src="/Snipaste_2025-09-29_21-37-47.png"
                                    alt=""
                                    className="absolute inset-0 w-full h-full object-cover"
                                    draggable={false}
                                    />
                                ): (<></>)}
                                {!cardData?.isActive && <div className="absolute inset-0 bg-gradient-to-br from-black/50 to-black/10" />}
                                
                                <div className="absolute flex flex-col top-5 left-8 opacity-60">
                                    <h1 className="!font-[Nunito] !font-semibold !text-2xl text-black">Balance</h1>
                                    <div className="flex gap-1 items-baseline">
                                        <h1 className={`!font-[Nunito] !font-bold !text-lg ${cardData?.isActive ? 'text-blue-900' : 'text-gray-900'}`}>{cardData?.currency ?? 'AU$'}</h1>
                                        <h1 className={`!font-[Nunito] !font-semibold !text-2xl ${cardData?.isActive ? 'text-blue-900' : 'text-gray-900'}`}>{cardData?.amount ?? 0}</h1>
                                    </div>
                                </div>

                                {cardData?.isCard && (
                                    <div className="absolute left-8 bottom-4 flex items-center gap-3 opacity-80">
                                        <div className="flex flex-col">
                                            <span className="!text-white/80 !text-xs !font-medium">
                                            {'Credit'}
                                            </span>

                                            <span className="!text-white/90 !text-xs !font-[ui-monospace,Menlo,Consolas,monospace] tracking-widest">
                                            {cardData?.cardNum
                                                ? cardData.cardNum.replace(/\s+/g, '').replace(/(\d{4})(?=\d)/g, '$1 ')
                                                : '•••• •••• •••• ••••'}
                                            </span>
                                        </div>

                                        {/* 可选：品牌小图标 */}
                                        {/* <img src="/mc.svg" alt="" className="h-4 w-auto" /> */}
                                    </div>
                                )}

                            </div>
                        </Card.Body>
                    </>
                </Box>
                <Box height={"full"} py={5} px={3}>
                    <Separator orientation={"vertical"} height={"full"} />
                </Box>
                <Box position="relative" p={5}>
                    <Float offsetX={5} offsetY={-7}>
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
                    </Float>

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

export default AccountsCard;
export type { AccountListItem };