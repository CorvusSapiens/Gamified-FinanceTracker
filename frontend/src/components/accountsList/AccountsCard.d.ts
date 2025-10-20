type AccountListItem = {
    id: number;
    title: string;
    amount: number;
    currency: string;
    expense: number;
    income: number;
    isCard: boolean;
    cardNum?: string;
    imgUrl?: string;
    isActive: boolean;
};
declare const AccountsCard: ({ data, isActive, onClick }: {
    data?: AccountListItem;
    isActive?: boolean;
    onClick?: () => void;
}) => import("react/jsx-runtime").JSX.Element;
export default AccountsCard;
export type { AccountListItem };
