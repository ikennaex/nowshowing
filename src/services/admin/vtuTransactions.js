import axiosClient from '../axiosClient';

/**
 * GET /admin/vtu/transactions?page=&limit=&service=&status=&from=&to=
 * Airtime/Data/Cable/Electricity transactions only, filtered server-side
 * out of the general transactions ledger via `meta.service`.
 */
export async function getVtuTransactions({
  page = 1,
  limit = 20,
  service = '',
  status = '',
  from = '',
  to = '',
} = {}) {
  const params = { page, limit };
  if (service) params.service = service;
  if (status) params.status = status;
  if (from) params.from = from;
  if (to) params.to = to;

  const { data } = await axiosClient.get('admin/vtu/transactions', { params });
  return data?.data || [];
}
