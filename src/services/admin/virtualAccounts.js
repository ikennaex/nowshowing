import axiosClient from '../axiosClient';

/**
 * GET /admin/virtual-accounts?page=&limit=&status=
 *
 * Backend quirk: it paginates (skip/limit) first and only applies the
 * `status` filter afterwards, in-memory, on a derived field (`active` if
 * a Paystack `dedicatedAccount` has been confirmed via webhook, else
 * `pending`). That means filter+pagination together can under-fill or
 * skip rows across pages. Stopgap: when a status filter is active, pull
 * one capped-at-100 page and filter+slice entirely client-side instead of
 * trusting the server to compose the two correctly.
 */
export async function getVirtualAccounts({ page = 1, limit = 20, status = '' } = {}) {
  if (!status) {
    const { data } = await axiosClient.get('admin/virtual-accounts', { params: { page, limit } });
    return data?.data || [];
  }

  const { data } = await axiosClient.get('admin/virtual-accounts', {
    params: { page: 1, limit: 100, status },
  });
  const filtered = data?.data || [];
  const start = (page - 1) * limit;
  return filtered.slice(start, start + limit);
}
