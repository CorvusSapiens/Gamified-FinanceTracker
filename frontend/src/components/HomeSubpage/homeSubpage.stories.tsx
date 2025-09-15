import type { Meta, StoryObj } from '@storybook/react-vite';

import HomeSubpage from './homeSubpage';

const meta = {
  component: HomeSubpage,
} satisfies Meta<typeof HomeSubpage>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {}
};