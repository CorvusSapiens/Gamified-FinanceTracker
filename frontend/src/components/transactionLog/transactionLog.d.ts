import type { ReactNode } from "react";
export type Transaction = {
    id: string | number;
    type: string;
    icon?: ReactNode;
    note?: string;
    date: string;
    amount: number;
};
export declare function formatLocalDate(date: Date): string;
export declare function toUiTransactions(dto: any): Transaction[];
export type TransactionTableProps = {
    title?: string;
    items?: Transaction[];
    showNote?: boolean;
    color?: "white" | "grey";
};
export default function TransactionTable({ title, items, showNote, color }: TransactionTableProps): import("react/jsx-runtime").JSX.Element;
