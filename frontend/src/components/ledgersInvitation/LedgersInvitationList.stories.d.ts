import type { StoryObj } from '@storybook/react-vite';
import type { LedgersInvitationListItemData } from './LedgersInvitationListItem';
declare const meta: {
    component: ({ data }: {
        data: LedgersInvitationListItemData[];
    }) => import("react/jsx-runtime").JSX.Element;
};
export default meta;
type Story = StoryObj<typeof meta>;
export declare const Default: Story;
export declare const Empty: Story;
