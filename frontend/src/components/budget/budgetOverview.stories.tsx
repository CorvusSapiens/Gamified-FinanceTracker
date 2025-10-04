import type { Meta, StoryObj } from '@storybook/react-vite';

import Overview from './budgetOverview';

const meta = {
  component: Overview,
} satisfies Meta<typeof Overview>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    spent: 300,
    left: 700,
    monthly: 1000,
    daily: 33,
    percentUsed: 30,
    categories: ['Food', 'Transport', 'Entertainment'],
    note: 'This is a sample budget note.',
    onSave: (newMonthly: number, newDaily: number) => {
      console.log('New Monthly Budget:', newMonthly);
    }
  }
};