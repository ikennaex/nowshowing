import axiosClient from '../axiosClient';

/**
 * GET /admin/vtu/config
 * Every pricing/availability override currently set. No entries at all
 * means every service runs at the provider's raw price, fully enabled.
 */
export async function getVtuConfigs() {
  const { data } = await axiosClient.get('admin/vtu/config');
  return data?.data || [];
}

/**
 * PUT /admin/vtu/config
 * Upserts on { service, network, planCode }. Omit planCode for a
 * network-wide override; include it for a single plan. Only pass the
 * fields you mean to change - omitted fields are left untouched server-side.
 */
export async function upsertVtuConfig(payload) {
  const { data } = await axiosClient.put('admin/vtu/config', payload);
  return data?.data;
}

/**
 * DELETE /admin/vtu/config/:id
 * Reverts that network/plan to default (enabled, no markup).
 */
export async function deleteVtuConfig(id) {
  const { data } = await axiosClient.delete(`admin/vtu/config/${id}`);
  return data;
}

/**
 * GET /admin/vtu/lookup/networks?service=
 * Live list of networks/providers straight from the VTU provider, so the
 * override form can offer a real dropdown instead of free text. Returns
 * [{ value, label }].
 */
export async function getVtuNetworkOptions(service) {
  const { data } = await axiosClient.get('admin/vtu/lookup/networks', { params: { service } });
  return data?.data || [];
}

/**
 * GET /admin/vtu/lookup/plans?service=&network=
 * Only meaningful for data/cable - airtime has no plan concept, and
 * electricity's "plans" endpoint is actually the disco list.
 */
export async function getVtuPlanOptions(service, network) {
  const { data } = await axiosClient.get('admin/vtu/lookup/plans', { params: { service, network } });
  return data?.data || [];
}
