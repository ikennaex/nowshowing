import axiosClient from '../axiosClient';

/**
 * GET /admin/audit-log?page=&limit=&adminId=&from=&to=
 * Not a general admin-activity log - it's a filtered view over the
 * transactions collection (rows where meta.adminId or meta.admin exists),
 * so it only ever shows wallet credit/debit actions. Suspend, verify,
 * freeze/unfreeze, SMM fulfill, and VTU config changes never land here.
 */
export async function getAuditLog({ page = 1, limit = 20, adminId = '', from = '', to = '' } = {}) {
  const params = { page, limit };
  if (adminId) params.adminId = adminId;
  if (from) params.from = from;
  if (to) params.to = to;

  const { data } = await axiosClient.get('admin/audit-log', { params });
  return data?.data || [];
}
