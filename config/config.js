
/* LOOTVault V2 frontend settings */
window.LOOT_API_BASE_URL = 'https://lootvaultv2dex.vercel.app';

window.LOOT_API_ENDPOINTS = {
  account: '/api/account',

  // Correct payment endpoints
  createPaymentIntent: '/create-payment',
  paymentStatus: '/payment-status',
  verifyPayment: '/verify-payment',

  withdrawalRequest: '/api/withdrawals/request',
  withdrawalHistory: '/api/withdrawals/history',
  transactionHistory: '/api/transactions',

  contestSubmit: '/api/contest/submit',
  contestStatus: '/api/contest/status',

  claim: '/api/mining/claim'
};
