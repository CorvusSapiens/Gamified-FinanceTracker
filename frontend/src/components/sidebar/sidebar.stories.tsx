import type { Meta, StoryObj } from '@storybook/react-vite';

import SideBar from './sidebar';
import { BiTestTube } from 'react-icons/bi';

const meta = {
  component: SideBar,
} satisfies Meta<typeof SideBar>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    className: "w-[250px]",
    testMode: true
  }
};