import type { Meta, StoryObj } from '@storybook/react-vite';

import CreateTransactionForm from './CreateTransaction';

const meta = {
  component: CreateTransactionForm,
} satisfies Meta<typeof CreateTransactionForm>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    
  }
};