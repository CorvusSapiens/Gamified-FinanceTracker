import type { Meta, StoryObj } from '@storybook/react-vite';

import BudgetCard from './budgetCard';
import { on } from 'events';

const meta = {
  component: BudgetCard,
} satisfies Meta<typeof BudgetCard>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    items: [
      { category: 'Food', budget: 300, spent: 150 },
      { category: 'Grocery', budget: 200, spent: 50 },
      { category: 'Entertainment', budget: 100, spent: 80 },
    
    ],
  }

};