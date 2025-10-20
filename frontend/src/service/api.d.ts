export declare const userAPI: {
    login: (credentials: {
        username: string;
        password: string;
    }) => Promise<any>;
    getWeeklyReport: (ledgerId: number) => Promise<any>;
    getMonthlyReport: (ledgerId: number, year: number, month: number) => Promise<any>;
    getYearlyReport: (ledgerId: number, year: number) => Promise<any>;
    getCustomRangeReport: (ledgerId: number, startDate: string, endDate: string) => Promise<any>;
    getLedgerList: () => Promise<any>;
    toggleLedgerActivation: (id: number) => Promise<any>;
    getPreCreateLedgerContext: () => Promise<any>;
    createLedgerCheckInvitingUserAvailability: (email: string) => Promise<any>;
    createLedger: (credentials: {
        name: String;
        type: String;
        budget: String;
        currency: String;
        invitedUsers: String[];
    }) => Promise<any>;
    getLedgersInvitationBadge: () => Promise<any>;
    getLedgersInvitationList: () => Promise<any>;
    respondToLedgersInvitation: (id: number, isAccept: boolean) => Promise<any>;
    getAccountList: () => Promise<any>;
    toggleAccountActivation: (id: number) => Promise<any>;
    getPreCreateAccountContext: () => Promise<any>;
    createAccount: (credentials: {
        name: String;
        balance: String;
        currency: String;
        isCard: boolean;
        cardNumber?: String;
    }) => Promise<any>;
    getNewTransactionContext: () => Promise<any>;
    createNewTransaction: (credentials: {
        name: String;
        ledger: String;
        type: String;
        account: String;
        amount: String;
        currency: String;
        category: String;
        date: String;
        interval: String;
        unit: String;
        recurrent: boolean;
        hasEndDate: boolean;
        recurStartDate: string | null;
        recurEndDate: string | null;
    }) => Promise<any>;
    getTransactionLog: (beginDate?: String, endDate?: String, selectedAccountId?: number) => Promise<any>;
    getBudget: (ledgerId: number) => Promise<any>;
    getCategoryBudgets: (ledgerId: number) => Promise<any>;
    updateBudget: (ledgerId: number, newBudget: number) => Promise<any>;
    updateCategoryBudget: (ledgerId: number, categoryId: number, newBudget: number) => Promise<any>;
    checkAchievementUnlocked: (achievementId: number) => Promise<any>;
    getAchievement: (achievementId: number) => Promise<any>;
    getAllGoods: () => Promise<any>;
    purchaseGoods: (goodsId: number) => Promise<any>;
    getTheme: () => Promise<any>;
};
export declare const opsAPI: {
    uploadGoods: (formdata: FormData) => Promise<any>;
    getAllGoods: () => Promise<any>;
};
