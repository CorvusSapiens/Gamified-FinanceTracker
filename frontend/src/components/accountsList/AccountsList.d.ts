import type { AccountListItem } from "./AccountsCard";
type AccountListProps = {
    data?: AccountListItem[];
    selectedId?: number;
    onSelect: (id: number) => void;
};
declare const AccountList: ({ data, selectedId, onSelect }: AccountListProps) => import("react/jsx-runtime").JSX.Element;
export default AccountList;
