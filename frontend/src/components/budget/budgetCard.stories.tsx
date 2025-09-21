import type { Meta, StoryObj } from '@storybook/react-vite';

import BudgetCard from './budgetCard';

const meta = {
  component: BudgetCard,
} satisfies Meta<typeof BudgetCard>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {

};