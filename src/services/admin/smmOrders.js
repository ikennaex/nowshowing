import axiosClient from '../axiosClient';

/**
 * GET /admin/smm-orders?page=&limit=&status=
 * Backend just `.skip().limit()`s - no total count comes back, so callers
 * page with SimplePager (prev/next) rather than a page-count UI.
 */
export async function getSmmOrders({ page = 1, limit = 20, status = '' } = {}) {
  const params = { page, limit };
  if (status) params.status = status;

  const { data } = await axiosClient.get('admin/smm-orders', { params });
  return data?.data || [];
}

/**
 * PATCH /admin/smm-orders/:id/fulfill
 * Purely a status flag - doesn't place the order with the upstream panel.
 */
export async function fulfillSmmOrder(id) {
  const { data } = await axiosClient.patch(`admin/smm-orders/${id}/fulfill`);
  return data?.data;
}
