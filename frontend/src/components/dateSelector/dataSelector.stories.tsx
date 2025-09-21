import type { Meta, StoryObj } from '@storybook/react-vite';

import DateSelector from './dateSelector';

const meta = {
  component: DateSelector,
} satisfies Meta<typeof DateSelector>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {}
};