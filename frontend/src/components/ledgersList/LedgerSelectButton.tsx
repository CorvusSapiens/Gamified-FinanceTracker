import { Menu, Button, Portal } from "@chakra-ui/react";
import { RiBookletLine } from "react-icons/ri";
import React from "react";

interface Ledger {
    id: number;
    name: string;
}

interface LedgerSelectButtonProps {
    ledgers: Ledger[];
    selectedLedger: number | null;
    onSelectLedger: (id: number) => void;
}

const LedgerSelectButton: React.FC<LedgerSelectButtonProps> = ({
    ledgers,
    selectedLedger,
    onSelectLedger,
}) => {
    return (
        <Menu.Root closeOnSelect={true}>
            <Menu.Trigger asChild>
                <Button
                    aria-label="Select Ledger"
                    variant="outline"
                    size="sm"
                    rounded="md"
                >
                    <RiBookletLine className="w-5 h-5" />
                </Button>
            </Menu.Trigger>

            <Portal>
                <Menu.Positioner>
                    <Menu.Content maxH="200px" minW="10rem" overflowY="auto">
                        <Menu.RadioItemGroup
                            value={selectedLedger !== null ? selectedLedger.toString() : undefined}
                            onValueChange={(e) => onSelectLedger(Number(e.value))}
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
    );
};

export default LedgerSelectButton;
