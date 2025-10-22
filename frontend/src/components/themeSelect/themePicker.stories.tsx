import type { Meta, StoryObj } from '@storybook/react-vite';
import { ThemePicker } from './themePicker';
import { useState } from 'react';

type ThemeOption = {
  id: string;
  name: string;
  bg?: string;
  bgGradient?: string;
  preview?: string;
};

const OPTIONS: ThemeOption[] = [
  { id: "default", name: "默认", bg: "#FFD54F" },
  { id: "orange",  name: "火焰橙", bgGradient: "linear(to-br, orange.300, red.400)" },
  // { id: "emerald", name: "琉璃绿", bgGradient: "linear(to-br, teal.400, green.500)" },
  // { id: "violet",  name: "青莲紫", bgGradient: "linear(to-br, purple.400, violet.500)" },
  // { id: "pink",    name: "樱绯红", bgGradient: "linear(to-br, pink.400, rose.500)" },
  // { id: "sky",     name: "晴空蓝", bgGradient: "linear(to-br, blue.400, cyan.500)" },
  // { id: "forest",  name: "林间月", preview: "/images/themes/forest.png" },
  // { id: "dune",    name: "黄昏沙丘", preview: "/images/themes/dune.png" },
];

const meta = {
  title: "Components/ThemeSelect/ThemePicker",
  component: ThemePicker,
} satisfies Meta<typeof ThemePicker>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    options: OPTIONS,
  },
};