import React from "react";
export interface SpendingData {
    category: string;
    totalAmount: number;
}
type Props = {
    data?: SpendingData[];
    valueSuffix?: string;
    colors?: string[];
};
declare const SpendingCategory: React.FC<Props>;
export default SpendingCategory;
