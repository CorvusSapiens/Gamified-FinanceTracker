// TransactionTable.stories.tsx
import type { Meta, StoryObj } from '@storybook/react-vite';
import TransactionTable, { type Transaction } from "./transactionLog";

const ITEMS: Transaction[] = [
  { id: 1, type: "Grocery",  note: "Should not spend ...", date: "13 Dec 2020", amount: 75.67 },
  { id: 2, type: "Delivery", note: "Spent too much",      date: "14 Dec 2020", amount: 250.0 },
  { id: 3, type: "Food",     note: "Delicious",           date: "07 Dec 2020", amount: 19.5 },
  { id: 4, type: "Gym",                                     date: "06 Dec 2020", amount: 5.5 },
  { id: 5, type: "Pet",      note: "Poor thing",           date: "31 Nov 2020", amount: 430.0 },
];

const meta = {
  title: "Components/TransactionLog/TransactionTable",
  component: TransactionTable,
//   args: {
//     title: "Transactions",
//   },
//   argTypes: {
//     showNote: { control: "boolean" },
//     title: { control: "text" },
//   },
} satisfies Meta<typeof TransactionTable>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    items: ITEMS,
    showNote: true,
  },
};

export const NoNote: Story = {
  args: {
    items: ITEMS,
    showNote: false,
  },
};

export const Empty: Story = {
  args: {
    items: [],
    showNote: true,
  },
};
