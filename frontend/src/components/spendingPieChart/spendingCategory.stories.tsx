import type { Meta, StoryObj } from '@storybook/react-vite';

import SpendingCategory from './spendingCategory';

const meta = {
  component: SpendingCategory,
} satisfies Meta<typeof SpendingCategory>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {}
};