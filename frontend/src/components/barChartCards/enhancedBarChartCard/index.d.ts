type BaseExpense = {
    date: string;
    spent: number;
    ratio: number;
};
type WeeklyExpense = BaseExpense & {
    day: string;
};
type MonthlyExpense = BaseExpense & {
    day: number;
};
type YearlyExpense = BaseExpense & {
    month: string;
};
type CustomExpense = BaseExpense & {
    period: string;
};
type WeeklyReport = {
    reportDate: string;
    weeklyFloat: number;
    dailyBudget: number;
    daily: WeeklyExpense[];
};
type MonthlyReport = {
    reportDate: string;
    monthlyFloat: number;
    dailyBudget: number;
    daily: MonthlyExpense[];
};
type YearlyReport = {
    reportDate: string;
    yearlyFloat: number;
    monthlyBudget: number;
    monthly: YearlyExpense[];
};
type CustomReport = {
    reportDate: string;
    customFloat: number;
    dailyBudget: number;
    daily: CustomExpense[];
};
type ReportData = WeeklyReport | MonthlyReport | YearlyReport | CustomReport;
type EnhancedBarChartCardProps = {
    report?: ReportData;
    color?: "white" | "grey";
    ledgerId?: number;
    startDate?: Date;
    endDate?: Date;
};
declare const EnhancedBarChartCard: ({ report: propReport, color, ledgerId, startDate, endDate }: EnhancedBarChartCardProps) => import("react/jsx-runtime").JSX.Element;
export default EnhancedBarChartCard;
