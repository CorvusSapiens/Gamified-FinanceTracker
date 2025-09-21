import React from "react";
import { BiPencil } from "react-icons/bi";

interface BudgetSummaryProps {
    monthly: number;       // 每月预算
    daily?: number;        // 每日预算（可选）
    percentUsed: number;   // 已使用百分比
    note: string;          // 提示语
    categories: string[];  // 支出类别
}

export const BudgetSummary: React.FC<BudgetSummaryProps> = ({
    monthly,
    daily,
    percentUsed,
    note,
    categories,
}) => {
    return (
        <div className=" pl-8 flex flex-col justify-center">

            <div className="flex items-center gap-2 mb-2">
                <h2 className="!text-l !font-bold">Each Month</h2>
                <button className="text-gray-400 hover:text-gray-600">
                    <BiPencil className="w-4 h-4" size={20} />
                </button>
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
