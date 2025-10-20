import { Button, HStack } from "@chakra-ui/react";
import { IoMdAddCircle } from "react-icons/io";

const HeaderNode = ({ middleTitle, middleSubtitle, onAddClick, OtherComponents }: { middleTitle: string, middleSubtitle?: string, onAddClick?: () => void, OtherComponents?: React.ReactNode }) => {

    return (
        <div className="flex flex-col select-none w-full">
            <div className="flex items-center justify-between w-full">
                <h1 style={{
                    marginBottom: 4,
                    fontSize: "44px",
                    fontWeight:"bold",
                    fontFamily: '"Abril Fatface", serif',
                    color: "var(--text-primary, #404040)"
                }}>
                    {middleTitle}
                </h1>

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
            </div>
            <p style={{
                marginLeft: 4,
                fontFamily: '"Readex Pro", sans-serif',
                fontSize: 16,
                fontWeight: 400,
                color: "#AEAEAE"
            }}>
                {middleSubtitle}
            </p>
        </div>
    )
}

export default HeaderNode;