import {
    Flex,
    Box,
    Text,
    IconButton,
    CloseButton,
    Portal,
    Drawer,
    Menu
} from "@chakra-ui/react"
import { RiMenuUnfold3Line } from "react-icons/ri";
import { IoMenu } from "react-icons/io5";
import { GoArrowSwitch } from "react-icons/go";
import SideBar from "../sidebar/sidebar";
import NewTransactionButton from "../sidebar/NewTransactionButton";
import React, { createContext, useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { userAPI } from "@/service/api"; 
import { useIsMobile } from "@/hook/useIsMobile"
import sidebarBg from '../../assets/theme/chikawa/background.png' //static for test
import { Outlet } from "react-router-dom";
import "./style.css";
import { useBoxSize } from "@/hook/useBoxSize";
import { useCurrentLedger } from "@/service/currentLedgerContext";
import { eventBus } from "@/utils/eventBus";

interface Ledger {
    id: number;
    title: string;
}

interface AppLayoutProps {
    middle?: React.ReactNode;
    right?: React.ReactNode;
    middleTitle?: string;
    middleSubtitle?: string;
    OtherComponents?: React.ReactNode;
    onAddClick?: () => void;
    showSwitchClick?: boolean;
}

const IMG_X_side = 333;
const IMG_X_main = 1223;

export type LayoutOutletContext = {
    headerHost: HTMLDivElement | null;
    middleHost: HTMLDivElement | null;
    rightHost: HTMLDivElement | null;
    setRightVisible: (visible: boolean) => void;
    setShowSwitchClick?: (v: boolean) => void
};

type UserTheme = {
    bgImage?: string;
    createIcon?: string;
    itemIcons?: string[];
    headerColor?: string;
    subTitleColor?: string;
};

interface ThemesContextType {
    theme: UserTheme | null;
    hasTheme: boolean;
    setTheme: React.Dispatch<React.SetStateAction<UserTheme | null>>;
    setHasTheme: (v: boolean) => void;
    fetchTheme: () => Promise<void>;
    themed: <T, >(v: T) => T | undefined;
};
export const ThemesContext = createContext<ThemesContextType | undefined>(undefined);

//refresh transaction after creation
interface TransactionsContextType {         
    register: (fn: () => Promise<void> | void) => void;                                                     
    refresh: () => void;
}

export const TransactionsContext = createContext<TransactionsContextType | undefined>(undefined);

const AppLayout: React.FC<AppLayoutProps> = ({
    middle,
    right,
    middleTitle,
    middleSubtitle,
    OtherComponents,
    onAddClick,
    showSwitchClick=true,
}) => {
    const [isRightVisible, setRightVisible] = useState(false);
    const [showSwitch, setShowSwitch] = useState(showSwitchClick ?? true);
    const isMobile = useIsMobile(900);

    // Ledger switching functionality
    const [ledgers, setLedgers] = useState<Ledger[]>([]);
    const [selectedLedger, setSelectedLedger] = useState<number | null>(null);
    const { setCurrentLedgerId } = useCurrentLedger();

    const fetchLedgers = useCallback(async () => {
        try {
            const data = await userAPI.getLedgerList();
            setLedgers(data.ledgersList);
            // 只有在还没有选中 ledger 时才设置第一个
            setSelectedLedger((prev) => {
                if (prev === null && data.ledgersList.length > 0) {
                    return data.ledgersList[0].id;
                }
                return prev;
            });
        } catch (error) {
            console.error("Failed to fetch ledgers:", error);
        }
    }, []);

    useEffect(() => {
        fetchLedgers();
    }, [fetchLedgers]);

    // 订阅 ledger 创建事件，自动刷新列表
    useEffect(() => {
        const handleLedgerCreated = () => {
            fetchLedgers();
        };

        const unsubscribe = eventBus.on('ledger:created', handleLedgerCreated);

        return () => {
            unsubscribe();
        };
    }, [fetchLedgers]);

    const onSwitchClick = (ledgerId: number) => {
        console.log("Switched ledger:", ledgerId);
        setCurrentLedgerId(ledgerId);
    }

    //Theme
    const [theme, setTheme] = useState<UserTheme | null>(null);
    const [hasTheme, setHasTheme] = useState(false);
    const fetchTheme = async () => {
        const theme = await userAPI.getTheme();
        setTheme(theme);
        setHasTheme(theme.id !== 0);
    }
    useEffect(() => {
        fetchTheme();
    }, []);
    const themed = <T,>(v: T): T | undefined => (hasTheme ? v : undefined);
    const themeContextValue = {
        theme,
        hasTheme,
        setTheme,
        setHasTheme,
        fetchTheme,
        themed
    };

    const sidebarRef = useRef<HTMLDivElement | null>(null);
    const mainRef = useRef<HTMLDivElement | null>(null);
    const sidebarSize = useBoxSize(sidebarRef.current);
    const mainSize = useBoxSize(mainRef.current);

    const [imgH, setImgH] = useState<number>();
    useLayoutEffect(() => {
        const i = new Image();
        i.onload = () => setImgH(i.naturalHeight);
        i.src = (sidebarBg as any).src ?? (sidebarBg as any);
    }, []);

    const [vh, setVh] = useState<number>(typeof window !== "undefined" ? window.innerHeight : 800);
    useLayoutEffect(() => {
        const onResize = () => setVh(window.innerHeight);
        window.addEventListener("resize", onResize);
        return () => window.removeEventListener("resize", onResize);
    }, []);

    const contH = (mainSize.borderHeight || vh) || 800;
    const scale = useMemo(() => {
        if (!imgH) return 1;
        return contH / imgH;
    }, [imgH, contH, isMobile]);

    const X_css_side = Math.round(IMG_X_side * scale);
    const X_css_main = Math.round(IMG_X_main * scale);

    const sidebarPosX = useMemo(() => {
        const w = sidebarSize.borderWidth || 0;
        return `${w - X_css_side}px`;
    }, [X_css_side, sidebarSize.borderWidth, isMobile]);

    const mainPosX = useMemo(() => {
        const w = mainSize.borderWidth || 0;
        return `${w - X_css_main}px`;
    }, [X_css_main, mainSize.borderWidth, isMobile]);

    //transactionContext
    const refreshRef = useRef<() => Promise<void> | void>(() => {});
    const register = (fn: () => Promise<void> | void) => {
        refreshRef.current = fn;
    };
    const refresh = () => {
        void refreshRef.current?.();
    };

    const [hosts, setHosts] = useState<LayoutOutletContext>({
        headerHost: null,
        middleHost: null,
        rightHost: null,
        setRightVisible,
        setShowSwitchClick: setShowSwitch
    });

    const headerHostCB = useCallback((el: HTMLDivElement | null) => {
        if(el) setHosts((h) => ({ ...h, headerHost: el }));
    }, []);

    const middleHostCB = useCallback((el: HTMLDivElement | null) => {
        if(el) setHosts((h) => ({ ...h, middleHost: el }));
    }, []);

    const rightHostCB = useCallback((el: HTMLDivElement | null) => {
        if(el) setHosts((h) => ({ ...h, rightHost: el }));
    }, []);

    if (isMobile) {
        return (
            <TransactionsContext.Provider value={{ register, refresh }}>
            <ThemesContext.Provider value={themeContextValue}>
                <Flex direction="column" h="100vh">
                    {/* Toolbar */}
                    <Flex p={2} justify="flex-start" align="center" shadow="none">
                        {/* Sidebar Button */}
                        <Drawer.Root placement="start" unmountOnExit={false}>
                            <Drawer.Trigger asChild focusRing={"none"}>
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
                            <Portal>
                                <Drawer.Backdrop />
                                <Drawer.Positioner>
                                    <Drawer.Content w="45vw" maxWidth={250}>
                                        <Drawer.Body pt="10" data-slot="sidebar">
                                            <SideBar showCat={false} hasTheme={false} />
                                        </Drawer.Body>
                                        <Drawer.CloseTrigger asChild>
                                            <CloseButton size="sm" _hover={{ bg: "transparent" }} />
                                        </Drawer.CloseTrigger>
                                    </Drawer.Content>
                                </Drawer.Positioner>
                            </Portal>
                        </Drawer.Root>

                        {/* Right Button */}
                        {
                            isRightVisible && (<Drawer.Root size="xl" unmountOnExit={false}>
                                <Drawer.Trigger asChild>
                                    <IconButton aria-label="right panel" variant="ghost" p={2} _hover={{ bg: "transparent" }}>
                                        More Data
                                        <RiMenuUnfold3Line className="transform -scale-x-100" />
                                    </IconButton>
                                </Drawer.Trigger>
                                <Portal>
                                    <Drawer.Backdrop />
                                    <Drawer.Positioner>
                                        <Drawer.Content maxW="500px">
                                            <Drawer.Body pt="10" data-slot="right">
                                                <div ref={rightHostCB} className="min-h-[60vh]" />
                                            </Drawer.Body>
                                            <Drawer.Footer />
                                            <Drawer.CloseTrigger asChild>
                                                <CloseButton size="sm" _hover={{ bg: "transparent" }} />
                                            </Drawer.CloseTrigger>
                                        </Drawer.Content>
                                    </Drawer.Positioner>
                                </Portal>
                            </Drawer.Root>)
                        }

                    </Flex>

                    {/* Middle */}
                    <Box flex="1" bg="#F2F2F2" p={4} overflowY="hidden" className="hide-scrollbar" display={"flex"} flexDirection={"column"}>
                        <Flex align="center" justify="space-between" top="0" zIndex={10} pb={4} mb={0}>
                            <div ref={headerHostCB} className="w-full"/>
                        </Flex>

                        <div ref={middleHostCB} className="flex-1 overflow-scroll hide-scrollbar" />

                        <div>
                            <NewTransactionButton
                                classNameAll="fixed bottom-0 right-4/11 w-[200px] h-[200px]"
                                classNameCat="bottom-[6vh] left-11/17 -translate-x-11/17"
                                classNamePen="bottom-[4vh] left-10/17 -translate-x-10/17"
                            />
                        </div>
                    </Box>

                    <Outlet context={hosts} />
                </Flex>
            </ThemesContext.Provider>
            </TransactionsContext.Provider>
        );
    }

    return (
        <TransactionsContext.Provider value={{ register, refresh }}>
        <ThemesContext.Provider value={themeContextValue}>
            <Flex minH="100vh">
                {/* Sidebar */}
                <Box
                    flex={"0.35"}
                    bg="white"
                    p={4}
                    position="sticky"
                    top={0}
                    h="100vh"
                    bgImage={themed(`url(${theme?.bgImage ?? sidebarBg})`)}
                    bgRepeat={themed("no-repeat")}
                    bgSize={themed("auto 100%")}
                    bgPos={themed(`${sidebarPosX} center`)}
                    ref={sidebarRef}
                >
                    <SideBar hasTheme={hasTheme} showCat={localStorage.getItem("role") == "USER"} />
                </Box>

                {/* <Flex flex={"1.77"}> */}
                    {/* Middle */}
                    <Box
                        flex={isRightVisible? "1": "1.84"}
                        bg="#F2F2F2"
                        px={6}
                        pt={0}
                        maxH="100vh"
                        minH="100vh"
                        display="flex"
                        flexDirection="column"
                        overflow="hidden" 
                        className="hide-scrollbar"
                        bgImage={themed(`url(${theme?.bgImage ?? sidebarBg})`)}
                        bgRepeat={themed("no-repeat")}
                        bgSize={themed(`${isRightVisible ? "auto 100%": "300% 100%"}`)}
                        bgPos={themed(`${isRightVisible ? mainPosX: "-660px"} center`)}
                        ref={mainRef}
                    >
                        {/* Header */}
                        <Flex
                            align="center"
                            justify="space-between"
                            top="0"
                            // bg="#F2F2F2"
                            zIndex={10}
                            pt={37}
                            pb={4}
                            mb={0}
                            w={"full"}
                            minW={"full"}
                        >
                            <div ref={headerHostCB} className="w-full"/>
                        </Flex>
                        <div ref={middleHostCB} className="overflow-scroll hide-scrollbar !pb-6" />
                    </Box>

                    {/* Right */}
                    {isRightVisible && (
                        <Box
                            flex="0.77"
                            bg="white"
                            p={6}
                            maxH="100vh"
                            minH="100vh"
                            display="flex"
                            flexDirection="column"
                            overflow="hidden" 
                            className="hide-scrollbar"
                            bgImage={themed(`url(${sidebarBg})`)}
                            bgRepeat={themed("no-repeat")}
                            bgSize={themed("auto 100%")}
                            bgPos={themed(`${-X_css_main}px center`)}
                        >
                            {/* Ledger Switch Button */}
                            {showSwitch && (
                                <Flex align="center" justify="end" position="sticky" top={0} zIndex={10} mb={4}>
                                    <Menu.Root closeOnSelect>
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
                            <div ref={rightHostCB} className="overflow-scroll hide-scrollbar h-full"/>
                        </Box>
                    )}
                {/* </Flex> */}

                <Outlet context={hosts} />
            </Flex>
        </ThemesContext.Provider>
        </TransactionsContext.Provider>
    );
};

export default AppLayout;