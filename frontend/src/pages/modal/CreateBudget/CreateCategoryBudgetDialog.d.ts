interface CreateCategoryBudgetProps {
    isOpen: boolean;
    onClose: () => void;
    ledgerId?: number;
    onSuccess?: () => void;
}
declare const CreateCategoryBudgetDialog: ({ isOpen, onClose, ledgerId, onSuccess }: CreateCategoryBudgetProps) => import("react/jsx-runtime").JSX.Element;
export default CreateCategoryBudgetDialog;
