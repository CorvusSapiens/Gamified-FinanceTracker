type DailyExpense = {
    date: string;
    day: string;
    spent: number;
    ratio: number;
};
type ReportResponse = {
    reportDate: string;
    weeklyFloat: number;
    dailyBudget: number;
    daily: DailyExpense[];
};
type BarChartCardProps = {
    report?: ReportResponse;
    color?: "white" | "grey";
    ledgerId?: number;
};
declare const SimpleBarChartCard: ({ report: propReport, color, ledgerId }: BarChartCardProps) => import("react/jsx-runtime").JSX.Element;
export default SimpleBarChartCard;
