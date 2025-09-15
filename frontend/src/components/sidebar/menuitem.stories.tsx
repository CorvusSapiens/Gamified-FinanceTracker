import type { Meta, StoryObj } from '@storybook/react-vite';

import MenuItem from './menuitem';
import { BiTestTube } from 'react-icons/bi';

const meta = {
  component: MenuItem,
} satisfies Meta<typeof MenuItem>;

export default meta;

type Story = StoryObj<typeof meta>;

interface MenuItemProps {
    text: string;
    icon: any;
    link?: string;
}

const item: MenuItemProps = {
    text: "Testing Menu Item",
    icon: BiTestTube,
    link: "/test"
}

export const Default: Story = {
  args: {
    item: item,
    testMode: true
  }
};