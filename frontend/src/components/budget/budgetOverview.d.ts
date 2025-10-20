interface OverviewCardProps {
    spent: number;
    left: number;
    monthly: number;
    daily: number;
    percentUsed: number;
    categories: string[];
    note: string;
    onSave: (newMonthly: number, newDaily: number) => void;
}
export default function OverviewCard({ spent, left, monthly, daily, percentUsed, categories, note, onSave, }: OverviewCardProps): import("react/jsx-runtime").JSX.Element;
export {};
