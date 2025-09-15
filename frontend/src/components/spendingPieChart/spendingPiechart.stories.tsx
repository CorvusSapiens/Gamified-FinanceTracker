import type { Meta, StoryObj } from '@storybook/react-vite';
import { ChakraProvider, defaultSystem } from "@chakra-ui/react";
import SpendingPiechart from './spendingPiechart';

const meta = {
  title: 'Components/SpendingPiechart/Piechart',
  component: SpendingPiechart,
  decorators: [
    (Story) => (
      <ChakraProvider value={defaultSystem}>
        <Story />
      </ChakraProvider>
    ),
  ],
} satisfies Meta<typeof SpendingPiechart>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};