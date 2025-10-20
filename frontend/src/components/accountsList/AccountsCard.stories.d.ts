import type { StoryObj } from '@storybook/react-vite';
import type { AccountListItem } from './AccountsCard';
declare const meta: {
    component: ({ data, isActive, onClick }: {
        data?: AccountListItem;
        isActive?: boolean;
        onClick?: () => void;
    }) => import("react/jsx-runtime").JSX.Element;
};
export default meta;
type Story = StoryObj<typeof meta>;
export declare const Default: Story;
export declare const CardMock: Story;
export declare const OthersMock: Story;
