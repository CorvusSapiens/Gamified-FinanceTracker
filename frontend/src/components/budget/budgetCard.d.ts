interface BudgetItemData {
    categoryId: number;
    categoryName: string;
    budget: number;
    spent: number;
}
export default function BudgetCard({ items, onSave, }: {
    items: BudgetItemData[];
    onSave: (index: number, newBudget: number) => void;
}): import("react/jsx-runtime").JSX.Element;
export {};
