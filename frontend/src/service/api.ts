import { apiClient } from './axios';

export const userAPI = {
  login: async (credentials: { username: string; password: string }) => {
    const response = await apiClient.post('/auth/login', credentials);
    return response.data;
  },

  // Analytics
  getWeeklyReport: async (ledgerId: number) => {
    const response = await apiClient.get(`/analytics/barchart/${ledgerId}`);
    return response.data;
  },

  getMonthlyReport: async (ledgerId: number, year: number, month: number) => {
    const response = await apiClient.get(`/analytics/monthly/${ledgerId}`, {
      params: { year, month }
    });
    return response.data;
  },

  getYearlyReport: async (ledgerId: number, year: number) => {
    const response = await apiClient.get(`/analytics/yearly/${ledgerId}`, {
      params: { year }
    });
    return response.data;
  },

  getCustomRangeReport: async (ledgerId: number, startDate: string, endDate: string) => {
    const response = await apiClient.get(`/analytics/custom/${ledgerId}`, {
      params: { startDate, endDate }
    });
    return response.data;
  },

  getCustomRangeSpending: async (ledgerId: number, startDate: string, endDate: string) => {
    const response = await apiClient.get(`transaction/summary?startDate=${startDate}&endDate=${endDate}&ledgerId=${ledgerId}`);
    console.log("API response:", response.data);
    return response.data;


  },
  getWeeklySpendingTrend: async (ledgerId: number) => {
    const response = await apiClient.get(`/analytics/spendtrend/${ledgerId}`);
    return response.data;
  },

  // Ledgers

  getLedgerList: async () => {
    const response = await apiClient.get('/ledger/');
    return response.data;
  },

  toggleLedgerActivation: async (id: number) => {
    const response = await apiClient.put('/ledger/toggleActivation', {}, {
      params: {
        ledgerId: id
      }
    });
    return response.data;
  },

  getPreCreateLedgerContext: async () => {
    const response = await apiClient.get('/ledger/create-context');
    return response.data;
  },

  createLedgerCheckInvitingUserAvailability: async (email: string) => {
    const response = await apiClient.get('/ledger/check-user-available', {
      params: {
        email: email
      }
    });
    return response.data;
  },

  existingLedgerCheckInvitingUserAvailability: async (email: string, ledgerId: number) => {
    const response = await apiClient.get(`/ledger/${ledgerId}/collaborators/${email}`);
    return response.data;
  },

  inviteUserForExistingLedger: async(ledgerId: number, inviteUsers: String[]) => {
    const response = await apiClient.post(`/ledger/${ledgerId}/collaborators`, inviteUsers);
    return response.data;
  },

  modifyCollaborationEntry: async(ledgerId:number, username: String, credentials:{operation: string, permission?: number}) => {
    const response = await apiClient.post(`/ledger/${ledgerId}/collaborators/${username}`, credentials);
    return response.data;
  },

  createLedger: async (credentials: { name: String, type: String, budget: String, currency: String, invitedUsers: String[] }) => {
    const response = await apiClient.post('/ledger/create', credentials);
    return response.data;
  },

  getLedgersInvitationBadge: async () => {
    const response = await apiClient.get('ledger/invitation-badge');
    return response.data;
  },

  getLedgersInvitationList: async () => {
    const response = await apiClient.get('/ledger/invitations');
    return response.data;
  },

  respondToLedgersInvitation: async (id: number, isAccept: boolean) => {
    const response = await apiClient.put('/ledger/respond-to-invitations', {}, {
      params: {
        invitationId: id,
        isAccept: isAccept
      }
    });
    return response.data;
  },

  fetchLedgerCollaboratorDetails: async(ledgerId?: number) => {
    if(!ledgerId) return;
    const response = await apiClient.get(`/ledger/${ledgerId}/collaborators`);
    return response.data;
  },

  //Accounts

  getAccountList: async () => {
    const response = await apiClient.get('/account/');
    return response.data;
  },

  toggleAccountActivation: async (id: number) => {
    const response = await apiClient.put('/account/toggleActivation', {}, {
      params: {
        accountId: id
      }
    });
    return response.data;
  },

  getPreCreateAccountContext: async () => {
    const response = await apiClient.get('/account/create-context');
    return response.data;
  },

  createAccount: async (credentials: { name: String, balance: String, currency: String, isCard: boolean, cardNumber?: String }) => {
    const response = await apiClient.post('/account/create', credentials);
    return response.data;
  },

  // Transactions

  getNewTransactionContext: async () => {
    const response = await apiClient.get('/transaction/options');
    return response.data;
  },

  createNewTransaction: async (credentials: {
    name: String, ledger: String,
    type: String, account: String, amount: String,
    currency: String, category: String, date: String,
    interval: String, unit: String, recurrent: boolean,
    hasEndDate: boolean, recurStartDate: string | null, recurEndDate: string | null
  }) => {
    const response = await apiClient.post('/transaction/create', credentials);
    return response.data;
  },

  getTransactionLog: async (beginDate?: String, endDate?: String, selectedAccountId?: number, currentLedgerId?: number) => {
    const response = await apiClient.get('/transaction/list', {
      params: {
        beginDate: beginDate,
        endDate: endDate,
        selectedAccountId: selectedAccountId,
        currentLedgerId: currentLedgerId,
      }
    });
    return response.data;
  },

  // Budgets
  getBudget: async (ledgerId: number) => {
    const response = await apiClient.get(`/budget/${ledgerId}`);
    return response.data;
  },


  getCategoryBudgets: async (ledgerId: number) => {
    const response = await apiClient.get(`/budget/${ledgerId}/category`);
    return response.data;
  },

  updateBudget: async (ledgerId: number, newBudget: number) => {
    const response = await apiClient.put(`/budget/${ledgerId}`, newBudget, {
      headers: { "Content-Type": "application/json" },
    });
    return response.data;
  },

  updateCategoryBudget: async (
    ledgerId: number,
    categoryId: number,
    newBudget: number
  ) => {
    const response = await apiClient.post(
      `/budget/${ledgerId}/categories/${categoryId}`,
      {
        ledgerId,
        categoryId,
        budget: newBudget,
      },
      { headers: { "Content-Type": "application/json" } }
    );
    return response.data;
  },
  
  // Achievements

  checkAchievementUnlocked: async(achievementName: string) => {
    const response = await apiClient.get(`/achievements/check-unlocked/${achievementName}`);
    return response.data;
  },

  getAchievement: async(achievementId: number) => {
    const response = await apiClient.get(`/achievements/${achievementId}`);
    return response.data;
  },
  getAchievementbyName: async(achievementName: string) => {
    const response = await apiClient.get(`/achievements/by-name/${achievementName}`);
    return response.data;
  },
  getUnlockedAchievements: async() => {
    const response = await apiClient.get('/achievements/unlocked-list');
    return response.data;
  },
  getAllAchievements: async() => {
    const response = await apiClient.get('/achievements/all-list');
    return response.data;
  },

    
  // Shop
  getAllGoods: async() => {
    const response = await apiClient.get('/store');
    return response.data;
  },
  purchaseGoods: async(goodsId: number) => {
    const response = await apiClient.get('/store/purchase/' + goodsId);
    return response.data;
  },
    
  // Settings
  getAllThemes: async () => {
    const response = await apiClient.get('/settings/theme/allThemes');
    return response.data;
  },

  setTheme: async (themeId: number) => {
    const response = await apiClient.put('/settings/theme/setTheme', {}, {
      params: {
        themeId: themeId
      }
    });
    return response.data;
  },

  getTheme: async () => {
    const response = await apiClient.get('/settings/theme/selectedTheme');
    return response.data;
  },

  // User Info
  getSelfAvatar: async () => {
    const response = await apiClient.get('/user/avatar');
    return response.data;
  },

  updateEmail: async (email: string) => {
    const response = await apiClient.put('/users/email', { email });
    return response.data;
  },

  changePassword: async (currentPassword: string, newPassword: string) => {
    const response = await apiClient.put('/users/password', {
      currentPassword,
      newPassword
    });
    return response.data;
  },
};

export const opsAPI = {
  uploadGoods: async (formdata: FormData) => {
    const response = await apiClient.post('/ops/newGoods', formdata, {
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    });
    return response.data;
  },
  getAllGoods: async() => {
    const response = await apiClient.get('/ops/allGoods');
    return response.data;
  },
  disableGoods: async(goodsId: number) => {
    const response = await apiClient.delete('/ops/disableGoods', {
      params: {
        goodsId: goodsId
      }
    });
    return response.data;
  }
};

  


