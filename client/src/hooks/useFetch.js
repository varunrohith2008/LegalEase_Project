import { useState, useEffect } from 'react';

const useFetch = (url, options = {}) => {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    useEffect(() => {
        if (!url) return;

        const abortController = new AbortController();
        const { signal } = abortController;

        const fetchData = async () => {
            setLoading(true);
            setError(null);
            try {
                const response = await fetch(url, { ...options, signal });
                if (!response.ok) {
                    throw new Error('Network response was not ok');
                }
                const result = await response.json();
                setData(result);
            } catch (err) {
                if (err.name !== 'AbortError') {
                    setError(err.message);
                }
            } finally {
                setLoading(false);
            }
        };

        fetchData();

        return () => {
            abortController.abort();
        };
    }, [url, JSON.stringify(options)]);

    return { data, loading, error };
};

export default useFetch;
