import axiosClient from '../axiosClient';

/**
 * GET /admin/dashboard
 * Returns { stats, recentTransactions, recentUsers }.
 */
export async function getDashboard() {
  const { data } = await axiosClient.get('admin/dashboard');
  return data?.data || data;
}
