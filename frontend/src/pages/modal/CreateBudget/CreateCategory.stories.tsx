import type { Meta, StoryObj } from '@storybook/react-vite';

import CreateCategoryBudgetDialog from './CreateCategoryBudgetDialog';


const meta = {
  component: CreateCategoryBudgetDialog,
} satisfies Meta<typeof CreateCategoryBudgetDialog>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
    args:{
        isOpen: true,
        onClose: () => {console.log("Closed")},
        categories: [
            { id: 1, name: "Food" },
            { id: 2, name: "Transport" },
            { id: 3, name: "Entertainment" }
        ],
        ledgerId: 1,
        onSuccess: () => {console.log("Success")}
    }


};