type LedgerListItem = {
    id?: number;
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
};
declare const LedgersCard: ({ data }: {
    data?: LedgerListItem;
}) => import("react/jsx-runtime").JSX.Element;
export default LedgersCard;
export type { LedgerListItem };
