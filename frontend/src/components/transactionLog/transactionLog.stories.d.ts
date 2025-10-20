import type { StoryObj } from '@storybook/react-vite';
import TransactionTable from "./transactionLog";
declare const meta: {
    title: string;
    component: typeof TransactionTable;
};
export default meta;
type Story = StoryObj<typeof meta>;
export declare const Default: Story;
export declare const NoNote: Story;
export declare const Empty: Story;
