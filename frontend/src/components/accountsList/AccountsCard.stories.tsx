import type { Meta, StoryObj } from '@storybook/react-vite';

import AccountsCard from './AccountsCard';
import type { AccountListItem } from './AccountsCard';

const meta = {
  component: AccountsCard,
} satisfies Meta<typeof AccountsCard>;

export default meta;

type Story = StoryObj<typeof meta>;

const creditCard: AccountListItem = {
    title: "Mock Account",
    amount: 499.98,
    currency: 'CN¥',
    expense: 500,
    income: 0.02,
    isCard: true,
    cardNum: '1111222233334444',
    isActive: true
}

const selfDefined: AccountListItem = {
    title: "Mock Account",
    amount: 499.98,
    currency: 'CN¥',
    expense: 500,
    income: 0.02,
    isCard: false,
    imgUrl: '/Snipaste_2025-09-29_21-37-47.png',
    isActive: true
}

export const Default : Story = {
    args:{}
}

export const CardMock: Story = {
    args: {
        data: creditCard
    }
}

export const OthersMock: Story = {
    args: {
        data: selfDefined
    }
}