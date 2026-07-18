import axiosClient from '../axiosClient';

export async function getUsers({ page = 1, limit = 20, search = '' } = {}) {
  const params = { page, limit };
  if (search) params.search = search;

  const { data } = await axiosClient.get('admin/users', { params });
  const payload = data?.data;

  if (Array.isArray(payload)) {
    const term = search.trim().toLowerCase();
    const filtered = term
      ? payload.filter((u) => {
          const haystack = [u.fullname, u.firstName, u.lastName, u.email, u.phoneNumber]
            .filter(Boolean)
            .join(' ')
            .toLowerCase();
          return haystack.includes(term);
        })
      : payload;

    const total = filtered.length;
    const totalPages = Math.max(1, Math.ceil(total / limit));
    const start = (page - 1) * limit;
    const pageItems = filtered.slice(start, start + limit);

    return {
      users: pageItems,
      pagination: { page, limit, total, totalPages },
    };
  }

  return payload;
}

/**
 * PUT /admin/user/:id
 * `payload` should only contain fields that actually changed.
 */
export async function updateUser(id, payload) {
  const { data } = await axiosClient.put(`admin/user/${id}`, payload);
  return data?.data;
}

/**
 * PATCH /admin/user/:id/suspend
 */
export async function suspendUser(id) {
  const { data } = await axiosClient.patch(`/admin/user/${id}/suspend`);
  return data?.data;
}

/**
 * PATCH /admin/user/:id/activate
 */
export async function activateUser(id) {
  const { data } = await axiosClient.patch(`/admin/user/${id}/activate`);
  return data?.data;
}

/**
 * PATCH /admin/user/:id/verify
 */
export async function verifyUser(id) {
  const { data } = await axiosClient.patch(`/admin/user/${id}/verify`);
  return data?.data;
}

/**
 * POST /admin/user/:id/wallet/credit
 * body: { amount, reason }
 */
export async function creditWallet(id, { amount, reason }) {
  const { data } = await axiosClient.post(`/admin/user/${id}/wallet/credit`, {
    amount,
    reason,
  });
  return data?.data;
}

/**
 * POST /admin/user/:id/wallet/debit
 * body: { amount, reason }
 */
export async function debitWallet(id, { amount, reason }) {
  const { data } = await axiosClient.post(`/admin/user/${id}/wallet/debit`, {
    amount,
    reason,
  });
  return data?.data;
}

/**
 * PATCH /admin/user/:id/wallet/freeze
 */
export async function freezeWallet(id) {
  const { data } = await axiosClient.patch(`/admin/user/${id}/wallet/freeze`);
  return data?.data;
}

/**
 * PATCH /admin/user/:id/wallet/unfreeze
 */
export async function unfreezeWallet(id) {
  const { data } = await axiosClient.patch(`/admin/user/${id}/wallet/unfreeze`);
  return data?.data;
}

/**
 * GET /admin/user/:id/transactions?page=&limit=&type=&status=&startDate=&endDate=
 * Returns { transactions, pagination } (or equivalent — see useUserDetail.js
 * for the small amount of shape-normalization applied on top of this).
 */
export async function getUserTransactions(
  id,
  { page = 1, limit = 20, type = '', status = '', startDate = '', endDate = '' } = {}
) {
  const params = { page, limit };
  if (type) params.type = type;
  if (status) params.status = status;
  if (startDate) params.startDate = startDate;
  if (endDate) params.endDate = endDate;

  const { data } = await axiosClient.get(`admin/user/${id}/transactions`, { params });
  const payload = data?.data;

  if (Array.isArray(payload)) {
    // Same situation as getUsers: backend returns the full, unfiltered,
    // unpaginated array regardless of page/limit/type/status/date params.
    // Filtering and paginating client-side here as a stopgap.
    let filtered = payload;

    if (type) {
      filtered = filtered.filter((t) => (t.type || '').toLowerCase() === type.toLowerCase());
    }
    if (status) {
      filtered = filtered.filter((t) => (t.status || '').toLowerCase() === status.toLowerCase());
    }
    if (startDate) {
      const start = new Date(startDate).getTime();
      filtered = filtered.filter((t) => new Date(t.createdAt).getTime() >= start);
    }
    if (endDate) {
      const end = new Date(endDate).getTime();
      filtered = filtered.filter((t) => new Date(t.createdAt).getTime() <= end);
    }

    const total = filtered.length;
    const totalPages = Math.max(1, Math.ceil(total / limit));
    const pageStart = (page - 1) * limit;
    const pageItems = filtered.slice(pageStart, pageStart + limit);

    return {
      transactions: pageItems,
      pagination: { page, limit, total, totalPages },
    };
  }

  return payload;
}

/**
 * GET /admin/user/:id
 * Used by the user detail page for the info card. Not explicitly listed
 * in the spec's endpoint list, but the detail page needs the user record
 * itself in addition to their transactions. If your backend doesn't expose
 * this route, drop this function and derive the user from the row the
 * admin clicked in the users table instead (see UserDetailPage.jsx comment).
 */
export async function getUserById(id) {
  const { data } = await axiosClient.get(`/admin/user/${id}`);
  return data?.data;
}
