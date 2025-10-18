import type { Meta, StoryObj } from '@storybook/react-vite';

import Goods from './Goods';
import type { GoodsDetail } from './Goods'

const meta = {
  component: Goods,
} satisfies Meta<typeof Goods>;

export default meta;

type Story = StoryObj<typeof meta>;

const mock:GoodsDetail = {
    title: "Mock",
    description: "Mocked Goods, which is for development only",
    imgurl: "https://creativexpo2.4pt.tw/assets/images/b4cebb56-b941-48a2-be9b-7dcb716adfc0.png",
    price: 20
}

const purchasedMock: GoodsDetail = {
    title: "Mock Purchased",
    description: "Mocked Goods, but is purchased. This is also for development only. ",
    imgurl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQHy7X2uksMn8m2Y7BTHRJvZLG07rv3BfjB7Q&s",
    price: 20,
    purchased: true
}

export const Default: Story = {
  args: {
    detail: mock,
    className: "w-50"
  }
};

export const Purchased: Story = {
  args: {
    detail: purchasedMock,
    className: "w-50"
  }
};

export { mock }