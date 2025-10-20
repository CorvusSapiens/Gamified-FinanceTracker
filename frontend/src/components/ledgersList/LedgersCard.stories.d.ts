import type { StoryObj } from '@storybook/react-vite';
import type { LedgerListItem } from './LedgersCard';
declare const meta: {
    component: ({ data }: {
        data?: LedgerListItem;
    }) => import("react/jsx-runtime").JSX.Element;
};
export default meta;
type Story = StoryObj<typeof meta>;
export declare const Default: Story;
export declare const SelfOwnedMock: Story;
export declare const OthersOwnedMock: Story;
