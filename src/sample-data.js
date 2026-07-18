export const sampleDashboardData = {
  stats: {
    totalUsers: 14,
    activeUsers: 7,
    walletBalance: 21706,
    totalRevenue: 467599,
    todayRevenue: 0,
    pendingOrders: 0,
    successfulOrders: 0,
    failedOrders: 0,
  },
  recentTransactions: [
    {
      _id: '6a511569733cea99b6ba3a99',
      user: { _id: '6a511385733cea99b6ba3a2f', email: 'olamilekantobi100@gmail.com' },
      type: 'debit',
      amount: 52,
      reference: 'airtime_1783698793055',
      status: 'success',
      meta: { service: 'airtime' },
      createdAt: '2026-07-10T15:53:13.544Z',
    },
    {
      _id: '6a5114ad733cea99b6ba3a49',
      user: { _id: '6a511385733cea99b6ba3a2f', email: 'olamilekantobi100@gmail.com' },
      type: 'credit',
      amount: 200,
      reference: '100033260710154957200786095029',
      status: 'success',
      meta: {},
      createdAt: '2026-07-10T15:50:05.073Z',
    },
  ],
  recentUsers: [
    {
      _id: '6a511385733cea99b6ba3a2f',
      email: 'olamilekantobi100@gmail.com',
      firstName: 'Omolayo',
      lastName: 'Asagunla',
      createdAt: '2026-07-10T15:45:09.952Z',
    },
  ],
};
