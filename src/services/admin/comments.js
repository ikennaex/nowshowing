import axiosClient from '../axiosClient';

/**
 * GET /comments/all?page=&limit=
 * Unlike every other admin list endpoint this returns the raw array
 * directly - no `{success,data}` envelope at all.
 */
export async function getAllComments({ page = 1, limit = 20 } = {}) {
  const { data } = await axiosClient.get('comments/all', { params: { page, limit } });
  return Array.isArray(data) ? data : [];
}

/** PUT /comments/:id/edit  body: { text } */
export async function editComment(id, text) {
  const { data } = await axiosClient.put(`comments/${id}/edit`, { text });
  return data?.comment;
}

/** DELETE /comments  body: { commentId } - id goes in the body, not the URL. */
export async function deleteComment(commentId) {
  const { data } = await axiosClient.delete('comments', { data: { commentId } });
  return data;
}
