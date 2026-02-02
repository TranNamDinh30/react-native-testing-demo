import { useState, useEffect } from 'react';

export const useUser = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch('https://api.example.com/user')
      .then(res => res.json())
      .then(json => {
        setData(json);
        setLoading(false);
      })
      .catch(() => {
        setError('Lỗi tải dữ liệu');
        setLoading(false);
      });
  }, []);

  return { data, loading, error };
};
