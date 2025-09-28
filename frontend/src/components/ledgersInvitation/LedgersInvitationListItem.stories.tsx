import type { Meta, StoryObj } from '@storybook/react-vite';

import LedgersInvitationListItem from './LedgersInvitationListItem';
import type { LedgersInvitationListItemData } from './LedgersInvitationListItem';

const meta = {
  component: LedgersInvitationListItem,
} satisfies Meta<typeof LedgersInvitationListItem>;

export default meta;

type Story = StoryObj<typeof meta>;

const editable_pending : LedgersInvitationListItemData = {
    inviter: "Leo",
    ledgerName: "Gaming Funds",
    inviteTime: "2025-09-25",
    permission: "EDITABLE",
    status: "PENDING"
}

const readonly_accepted : LedgersInvitationListItemData = {
    inviter: "Chimi",
    ledgerName: "Mayhem Ball Funds",
    inviteTime: "2025-09-25",
    permission: "READONLY",
    status: "ACCEPTED"
}

const editable_declined : LedgersInvitationListItemData = {
    inviter: "Leo",
    ledgerName: "Genshin Funds",
    inviteTime: "2025-09-25",
    permission: "EDITABLE",
    status: "DECLINED"
}

export const Default : Story = {
    args:{}
}

export const PENDING: Story = {
    args: {
        data: editable_pending
    }
}

export const ACCEPTED: Story = {
    args: {
        data: readonly_accepted
    }
}

export const DECLINED: Story = {
    args: {
        data: editable_declined
    }
}