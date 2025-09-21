import React, { useState } from "react";
import { BiPencil } from "react-icons/bi";
import {
  Popover, Portal, Input, Button, Stack, Box, Text,
} from "@chakra-ui/react";

interface BudgetSummaryProps {
  monthly: number;       // 每月预算
  daily?: number;        // 每日预算（可选，自动算）
  percentUsed: number;   // 已使用百分比
  note: string;          // 提示语
  categories: string[];  // 支出类别
  onSave?: (newMonthly: number, newDaily: number) => void; // 保存回调
}

export const BudgetSummary: React.FC<BudgetSummaryProps> = ({
  monthly,
  daily,
  percentUsed,
  note,
  categories,
  onSave,
}) => {
  const [open, setOpen] = useState(false);
  const [tempMonthly, setTempMonthly] = useState(monthly);

  const handleSave = () => {
    const newDaily = Math.round(tempMonthly / 30); // 自动算每日预算
    onSave?.(tempMonthly, newDaily);
    setOpen(false); // 保存后关闭
  };

  return (
    <div className="pl-8 flex flex-col justify-center">
      <div className="flex items-center gap-2 mb-2">
        <h2 className="!text-l !font-bold">Each Month</h2>

        <Popover.Root open={open} onOpenChange={(e) => setOpen(e.open)}>
          <Popover.Trigger asChild>
            <button
              onMouseDown={(e) => e.preventDefault()}
              className="text-gray-400 hover:text-gray-600"
            >
              <BiPencil className="w-4 h-4" size={20} />
            </button>
          </Popover.Trigger>

          <Portal>
            <Popover.Positioner>
              <Popover.Content>
                <Popover.Arrow />
                <Popover.Body>
                  <Stack gap="4">
                    <Box>
                      <Text fontSize="sm" mb={1}>Set Monthly Budget</Text>
                      <Input
                        type="number"
                        value={tempMonthly}
                        onChange={(e) => setTempMonthly(Number(e.target.value))}
                      />
                    </Box>
                    <Button size="sm" colorScheme="blue" onClick={handleSave}>
                      Save
                    </Button>
                  </Stack>
                </Popover.Body>
                <Popover.CloseTrigger />
              </Popover.Content>
            </Popover.Positioner>
          </Portal>
        </Popover.Root>
      </div>

      <div className="flex items-baseline gap-2 !mb-2 !mt-1">
        <p className="!text-2xl !font-bold text-blue-500">${monthly}</p>
        {daily && <p className="text-gray-400">~ ${daily} each day</p>}
      </div>

      <p className="text-gray-600 text-sm mb-2 !font-medium !mx-1">
        You’ve used {percentUsed}% of your budget. {note}
      </p>

      <p className="text-gray-400 !text-xs">
        Top spending categories: {categories.join(", ")}
      </p>
    </div>
  );
};
