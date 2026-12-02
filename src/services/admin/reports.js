import axiosClient from '../axiosClient';

/**
 * GET /admin/reports/:type - unpaginated, meant for "download the full
 * picture." JSON by default; pass format: 'csv' to get a blob you can
 * trigger a browser download with.
 */
export async function getReport(type, { from = '', to = '' } = {}) {
  const params = {};
  if (from) params.from = from;
  if (to) params.to = to;

  const { data } = await axiosClient.get(`admin/reports/${type}`, { params });
  return data?.data;
}

export async function downloadReportCsv(type, { from = '', to = '' } = {}) {
  const params = { format: 'csv' };
  if (from) params.from = from;
  if (to) params.to = to;

  const response = await axiosClient.get(`admin/reports/${type}`, {
    params,
    responseType: 'blob',
  });

  const url = window.URL.createObjectURL(response.data);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${type}-report.csv`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.URL.revokeObjectURL(url);
}
