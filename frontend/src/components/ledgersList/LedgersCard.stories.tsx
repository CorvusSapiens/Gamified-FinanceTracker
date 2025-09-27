import type { Meta, StoryObj } from '@storybook/react-vite';

import LedgersCard from './LedgersCard';
import type { LedgerListItem } from './LedgersCard';

const meta = {
  component: LedgersCard,
} satisfies Meta<typeof LedgersCard>;

export default meta;

type Story = StoryObj<typeof meta>;

const selfowned: LedgerListItem = {
    title: "Mock Ledger",
    amount: 499.98,
    currency: 'CN¥',
    expense: 500,
    income: 0.02,
    isOthersOwned: false,
    isCollaborated: true,
    collaborators: ['Leo', 'Chimitan'],
    isActive: true
}

const othersOwned: LedgerListItem = {
    title: "Mock Ledger",
    amount: 499.98,
    currency: 'CN¥',
    expense: 500,
    income: 0.02,
    isOthersOwned: true,
    owner: 'Chimitan',
    isCollaborated: true,
    collaborators: ['Leo', 'Chimitan'],
    isActive: true
}

export const Default : Story = {
    args:{}
}

export const SelfOwnedMock: Story = {
    args: {
        data: selfowned
    }
}

export const OthersOwnedMock: Story = {
    args: {
        data: othersOwned
    }
}