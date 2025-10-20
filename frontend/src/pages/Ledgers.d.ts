import type { LedgersInvitationListItemData } from "@/components/ledgersInvitation/LedgersInvitationListItem";
interface LedgersContextType {
    fetchLedgerList: () => Promise<void>;
    fetchInvitationList: () => Promise<void>;
    fetchBadge: () => Promise<void>;
    invitationList: LedgersInvitationListItemData[] | undefined;
    invitationBadge: number;
}
export declare const LedgersContext: import("react").Context<LedgersContextType | undefined>;
interface TransactionsContextType {
    fetchTransactionList: () => Promise<void>;
}
export declare const TransactionsContext: import("react").Context<TransactionsContextType | undefined>;
declare const Ledgers: () => import("react/jsx-runtime").JSX.Element;
export default Ledgers;
