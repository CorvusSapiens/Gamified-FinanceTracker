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
declare const LedgerSelectButton: React.FC<LedgerSelectButtonProps>;
export default LedgerSelectButton;
