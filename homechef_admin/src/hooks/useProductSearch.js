import { useCallback, useEffect, useState } from 'react';
import api from '../api/axiosClient.js';

export default function useProductSearch({
  q = '',
  category = '',
  status = '',
  page = 1,
  limit = 15,
}) {
  const [data, setData] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [reloadKey, setReloadKey] = useState(0);

  const reload = useCallback(() => {
    setReloadKey((prev) => prev + 1);
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    let ignore = false;

    async function load() {
      setLoading(true);
      setError(null);

      const queryParams = { page, limit };
      const trimmedQ = typeof q === 'string' ? q.trim() : '';
      if (trimmedQ) queryParams.q = trimmedQ;
      if (category) queryParams.category = category;
      if (status) queryParams.status = status;

      try {
        const res = await api.get('/products', {
          params: queryParams,
          signal: controller.signal,
        });
        if (!ignore) {
          setData(res.data?.data || []);
          setTotal(res.data?.total ?? 0);
        }
      } catch (err) {
        const isCanceled =
          err.name === 'CanceledError' ||
          err.code === 'ERR_CANCELED' ||
          controller.signal.aborted;
        if (!isCanceled && !ignore) {
          const message =
            err.response?.data?.message || err.message || 'Không thể tải danh sách sản phẩm';
          setError(message);
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    }

    load();

    return () => {
      ignore = true;
      controller.abort();
    };
  }, [q, category, status, page, limit, reloadKey]);

  return { data, total, loading, error, reload };
}
