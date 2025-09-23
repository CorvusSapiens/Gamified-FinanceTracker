import { apiClient } from './axios';

export const userAPI = {
  login: async (credentials: { username: string; password: string }) => {
    const response = await apiClient.post('/auth/login', credentials);
    return response.data;
  },

  getPreCreateLedgerContext: async() => {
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

  createLedger: async(credentials: {name: String, type: String, budget: String, currency: String, invitedUsers: String[]}) => {
    const response = await apiClient.post('/ledger/create', credentials);
    return response.data;
  }
};