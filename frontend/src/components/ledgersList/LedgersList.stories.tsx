import type { Meta, StoryObj } from '@storybook/react-vite';

import LedgersList from './LedgersList';
import type { LedgerListItem } from './LedgersCard';

const meta = {
  component: LedgersList,
} satisfies Meta<typeof LedgersList>;

export default meta;

type Story = StoryObj<typeof meta>;

const mockdata : LedgerListItem[] = [
        {
            id: 2,
            title: "General",
            amount: 0.00,
            currency: "AU$",
            expense: 0.00,
            income: 0.00,
            isOthersOwned: false,
            owner: "leo",
            isCollaborated: false,
            collaborators: [],
            isActive: true
        }
    ]

export const Default : Story = {
    args:{data:mockdata}
}