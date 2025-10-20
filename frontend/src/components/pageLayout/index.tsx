import {
    Flex,
    Button,
    Box,
    Heading,
    Text,
    IconButton,
    CloseButton,
    Portal,
    Drawer,
    HStack,
    Menu
} from "@chakra-ui/react"
import { IoMdAddCircle } from "react-icons/io";
import { RiMenuUnfold3Line } from "react-icons/ri";
import { IoMenu } from "react-icons/io5";
import { GoArrowSwitch } from "react-icons/go";
import SideBar from "../sidebar/sidebar";
import NewTransactionButton from "../sidebar/NewTransactionButton";
import React, { useEffect, useState } from "react";
import { userAPI } from "@/service/api"; 
import { useIsMobile } from "@/hook/useIsMobile"
import "./style.css";

interface Ledger {
    id: number;
    title: string;
}

interface AppLayoutProps {
    middle: React.ReactNode;
    right: React.ReactNode;
    middleTitle?: string;
    middleSubtitle?: string;
    OtherComponents?: React.ReactNode;
    onAddClick?: () => void;
    showSwitchClick?: boolean;
}

const AppLayout: React.FC<AppLayoutProps> = ({
    middle,
    right,
    middleTitle,
    middleSubtitle,
    OtherComponents,
    onAddClick,
    showSwitchClick=true,
}) => {
    const isMobile = useIsMobile(900);

    const [ledgers, setLedgers] = useState<Ledger[]>([]);
    const [selectedLedger, setSelectedLedger] = useState<number | null>(null);

    useEffect(() => {
    const fetchLedgers = async () => {
        try {
            const data = await userAPI.getLedgerList();
            setLedgers(data.ledgersList);
            if (data.ledgersList.length > 0) {
            setSelectedLedger(data.ledgersList[0].id);
            }
        } catch (error) {
            console.error("Failed to fetch ledgers:", error);
        }
        };

        fetchLedgers();
    }, []);

    const onSwitchClick = (ledgerId: number) => {
        console.log("Switched ledger:", ledgerId)
    }

    if (isMobile) {
        return (
            <Flex direction="column" minH="100vh">
                {/* Toolbar */}
                <Flex
                    p={2}
                    justify="flex-start"
                    align="center"
                    shadow="none"
                >
                    {/* Sidebar Button */}
                    <Drawer.Root placement="start">
                        <Drawer.Trigger asChild>
                            <IconButton
                                aria-label="menu"
                                justifyContent="flex-start"
                                flex="1"
                                variant="ghost"
                                _hover={{ bg: "transparent" }}
                                p={2}
                            >
                                <IoMenu />
                                Menu
                            </IconButton>
                        </Drawer.Trigger>
                        {showSwitchClick && <Flex
                            top={0}
                            flex="1"
                            bg="white"
                            pr={8}
                        >
                            <IconButton
                                p={0}
                                aria-label="add action"
                                variant="ghost"
                                onClick={onSwitchClick}
                                rounded="full"
                                _hover={{ bg: "transparent" }}
                            >
                                <Text fontSize={14}>
                                        Daily Ldeger
                                </Text>
                                <GoArrowSwitch />
                            </IconButton>
                        </Flex>}
                        <Portal>
                            <Drawer.Backdrop />
                            <Drawer.Positioner>
                                <Drawer.Content w="45vw" maxWidth={250}>
                                    <Drawer.Body pt="10" spaceY="3">
                                        <SideBar showCat={false} />
                                    </Drawer.Body>
                                    <Drawer.CloseTrigger asChild>
                                        <CloseButton
                                            size="sm"
                                            _hover={{ bg: "transparent" }}
                                        />
                                    </Drawer.CloseTrigger>
                                </Drawer.Content>
                            </Drawer.Positioner>
                        </Portal>
                    </Drawer.Root>

                    {/* Right Button */}
                    <Drawer.Root size="xl">
                        <Drawer.Trigger asChild>
                            <IconButton
                                aria-label="right panel"
                                variant="ghost"
                                p={2}
                                _hover={{ bg: "transparent" }}
                            >
                                More Data
                                <RiMenuUnfold3Line
                                    className="transform -scale-x-100" />
                            </IconButton>
                        </Drawer.Trigger>
                        <Portal>
                            <Drawer.Backdrop />
                            <Drawer.Positioner>
                                <Drawer.Content maxW="500px">
                                    <Drawer.Body pt="10" >
                                        {right}
                                    </Drawer.Body>
                                    <Drawer.Footer>
                                    </Drawer.Footer>
                                    <Drawer.CloseTrigger asChild>
                                        <CloseButton
                                            size="sm"
                                            _hover={{ bg: "transparent" }}
                                        />
                                    </Drawer.CloseTrigger>
                                </Drawer.Content>
                            </Drawer.Positioner>
                        </Portal>
                    </Drawer.Root>
                </Flex>

                {/* Middle */}
                <Box flex="1" bg="#F2F2F2" p={4} overflowY="auto" className="hide-scrollbar">
                    {/* Header */}
                    <Flex
                        align="center"
                        justify="space-between"
                        position="sticky"
                        top="0"
                        zIndex={10}
                        pb={4}
                        mb={0}
                    >
                        <Box>
                            {middleTitle && (
                                <Heading
                                    mb={1}
                                    fontSize="44px"
                                    fontFamily='"Abril Fatface", serif'
                                    color="var(--text-primary, #404040)"
                                >
                                    {middleTitle}
                                </Heading>
                            )}
                            {middleSubtitle && (
                                <Text
                                    ml={1}
                                    fontFamily='"Readex Pro", sans-serif'
                                    fontSize="16px"
                                    fontWeight="400"
                                    fontStyle="normal"
                                    color="#AEAEAE"
                                >
                                    {middleSubtitle}
                                </Text>
                            )}
                        </Box>

                        <HStack>
                            {/* Other Components */}
                            {OtherComponents}

                            {/* Add button */}
                            {onAddClick && (
                                <Button
                                    aria-label="add action"
                                    variant="ghost"
                                    onClick={onAddClick}
                                    rounded="full"
                                    size="2xl"
                                    _hover={{ bg: "transparent" }}
                                >
                                    <IoMdAddCircle />
                                </Button>
                            )}
                        </HStack>

                    </Flex>
                    {middle}
                    <div>
                        <NewTransactionButton
                            classNameAll="fixed bottom-0 right-4/11 w-[200px] h-[200px]"
                            classNameCat="bottom-[6vh] left-11/17 -translate-x-11/17"
                            classNamePen="bottom-[4vh] left-10/17 -translate-x-10/17"
                        />
                    </div>
                </Box>
            </Flex>
        );
    }

    return (
        <Flex minH="100vh">
            {/* Sidebar */}
            <Box
                flex="0.35"
                bg="white"
                p={4}
                position="sticky"
                top={0}
                h="100vh"
            >
                <SideBar />
            </Box>

            {/* Middle */}
            <Box
                flex="1"
                bg="#F2F2F2"
                px={6}
                pt={0}
                h="100vh"
                overflowY="auto"
                className="hide-scrollbar"
            >
                {/* Header */}
                <Flex
                    align="center"
                    justify="space-between"
                    position="sticky"
                    top="0"
                    bg="#F2F2F2"
                    zIndex={10}
                    pt={37}
                    pb={4}
                    mb={0}
                >
                    <Box>
                        {middleTitle && (
                            <Heading
                                mb={1}
                                fontSize="44px"
                                fontFamily='"Abril Fatface", serif'
                                color="var(--text-primary, #404040)"
                            >
                                {middleTitle}
                            </Heading>
                        )}
                        {middleSubtitle && (
                            <Text
                                ml={1}
                                fontFamily='"Readex Pro", sans-serif'
                                fontSize="16px"
                                fontWeight="400"
                                fontStyle="normal"
                                color="#AEAEAE"
                            >
                                {middleSubtitle}
                            </Text>
                        )}
                    </Box>

                    <HStack>
                        {OtherComponents}
                        {/* Add button */}
                        {onAddClick && (
                            <IconButton
                                aria-label="add action"
                                variant="ghost"
                                onClick={onAddClick}
                                rounded="full"
                                size="2xl"
                                _hover={{ bg: "transparent" }}
                            >
                                <IoMdAddCircle />
                            </IconButton>
                        )}
                    </HStack>

                </Flex>
                {middle}
            </Box>

            {/* Right */}
            <Box flex="0.77" bg="white" pt={0} pb={6} px={6} h="100vh" overflowY="auto" className="hide-scrollbar">
                {!showSwitchClick && <Flex pt={6}></Flex>}
                {showSwitchClick && (
                    <Flex align="center" justify="end" position="sticky" top={0} bg="white" zIndex={10} pt={6}>
                        <Menu.Root closeOnSelect >
                            <Menu.Trigger asChild>
                                <IconButton
                                p={0}
                                aria-label="switch ledger"
                                variant="ghost"
                                size="xl"
                                focusRing={"none"}
                                backgroundColor={"transparent"}

                                _hover={{ bg: "transparent" }}
                                >
                                <Flex align="center" gap={2}>
                                    <Text fontSize={14}>
                                    {ledgers.find(l => l.id === selectedLedger)?.title || "Select Ledger"}
                                    </Text>
                                    <GoArrowSwitch />
                                </Flex>
                                </IconButton>
                            </Menu.Trigger>

                        <Portal>
                            <Menu.Positioner>
                            <Menu.Content maxH="200px" minW="10rem" overflowY="auto">
                                <Menu.RadioItemGroup
                                value={selectedLedger !== null ? selectedLedger.toString() : undefined}
                                onValueChange={(e) => {
                                    const ledgerId = Number(e.value)
                                    setSelectedLedger(Number(e.value))
                                    onSwitchClick(ledgerId)
                                }}
                                >
                                {ledgers.map((ledger) => (
                                    <Menu.RadioItem key={ledger.id} value={ledger.id.toString()}>
                                    {ledger.title}
                                    <Menu.ItemIndicator />
                                    </Menu.RadioItem>
                                ))}
                                </Menu.RadioItemGroup>
                            </Menu.Content>
                            </Menu.Positioner>
                        </Portal>
                        </Menu.Root>
                    </Flex>
                    )}
                {right}
            </Box>
        </Flex>
    )
}

export default AppLayout