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
} from "@chakra-ui/react"
import { IoMdAddCircle } from "react-icons/io";
import { RiMenuUnfold3Line } from "react-icons/ri";
import { IoMenu } from "react-icons/io5";
import SideBar from "../sidebar/sidebar";
import NewTransactionButton from "../sidebar/NewTransactionButton";
import { useIsMobile } from "@/hook/useIsMobile"
import Draggable from 'react-draggable'
import "./style.css";

interface AppLayoutProps {
    middle: React.ReactNode;
    right?: React.ReactNode;
    middleTitle?: string;
    middleSubtitle?: string;
    OtherComponents?: React.ReactNode;
    onAddClick?: () => void;
}

const AppLayout: React.FC<AppLayoutProps> = ({
    middle,
    right,
    middleTitle,
    middleSubtitle,
    OtherComponents,
    onAddClick,
}) => {
    const isMobile = useIsMobile(900);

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
                    {right && (<Drawer.Root size="xl">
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
                    </Drawer.Root>)}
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
                        {localStorage.getItem("role") == "USER" && (<NewTransactionButton
                            classNameAll="fixed bottom-0 right-4/11 w-[200px] h-[200px]"
                            classNameCat="bottom-[6vh] left-11/17 -translate-x-11/17"
                            classNamePen="bottom-[4vh] left-10/17 -translate-x-10/17"
                        />)}
                    </div>
                </Box>
            </Flex>
        );
    }

    return (
        <Flex minH="100vh">
            {/* Sidebar */}
            <Box

                bg="white"
                p={4}
                position="
                sticky"
                top={0}
                h="100vh"
                w="300px"
            >
                <SideBar showCat={localStorage.getItem("role") == "USER"}/>
            </Box>
            <Flex w="full">
                {/* Middle */}
                <Box
                    flex={1}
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
                {
                    right && (
                        <Box flex="1" bg="white" p={6} h="100vh" overflowY="auto" className="hide-scrollbar">
                            {right}
                        </Box>
                    )
                }
            </Flex>

        </Flex>
    )
}

export default AppLayout