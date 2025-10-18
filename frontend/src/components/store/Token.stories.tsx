import type { Meta, StoryObj } from '@storybook/react-vite';

import Token from './Token';

const meta = {
  component: Token,
} satisfies Meta<typeof Token>;

export default meta;

type Story = StoryObj<typeof meta>;

const value = 20

export const Default: Story = {
  args: {
    value: value
  }
};