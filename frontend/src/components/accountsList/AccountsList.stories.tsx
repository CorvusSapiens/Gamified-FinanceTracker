import type { Meta, StoryObj } from '@storybook/react-vite';

import AccountsList from './AccountsList';
import type { AccountListItem } from './AccountsCard';

const meta = {
  component: AccountsList,
} satisfies Meta<typeof AccountsList>;

export default meta;

type Story = StoryObj<typeof meta>;

const mockdata : AccountListItem[] = [
        {
            title: "Mock Account",
            amount: 499.98,
            currency: 'CN¥',
            expense: 500,
            income: 0.02,
            type: 1,
            cardNum: '1111222233334444',
            isActive: true
        },
        {
            title: "Mock Account",
            amount: 499.98,
            currency: 'CN¥',
            expense: 500,
            income: 0.02,
            type: 2,
            imgUrl: '/Snipaste_2025-09-29_21-37-47.png',
            isActive: true
        }
    ]

export const Default : Story = {
    args:{data:mockdata}
}