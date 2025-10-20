type SmartBarChartCardProps = {
    color?: "white" | "grey";
    ledgerId?: number;
    startDate?: Date;
    endDate?: Date;
};
/**
 * Smart Bar Chart Card that automatically determines the best visualization
 * based on the date range:
 * - ≤ 7 days: Weekly view (daily breakdown)
 * - ≤ 31 days: Monthly view (daily breakdown within month)
 * - ≤ 1 year: Yearly view (monthly breakdown)
 * - > 1 year: Custom view (period-based breakdown)
 */
declare const SmartBarChartCard: ({ color, ledgerId, startDate, endDate }: SmartBarChartCardProps) => import("react/jsx-runtime").JSX.Element;
export default SmartBarChartCard;
