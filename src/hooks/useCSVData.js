import { useState, useEffect } from 'react';
import Papa from 'papaparse';

/**
 * Hook to fetch and parse CSV data
 * @param {string} url - Path to the CSV file (relative to public folder)
 * @param {Function} transformFn - Optional function to transform the parsed data
 * @returns {Object} { data, loading, error }
 */
const useCSVData = (url, transformFn = null) => {
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchData = async () => {
            try {
                setLoading(true);
                // Add timestamp to prevent caching during edits
                const cacheBuster = `?t=${new Date().getTime()}`;
                const response = await fetch(url + cacheBuster, {
                    cache: 'no-store',
                    headers: {
                        'Pragma': 'no-cache',
                        'Cache-Control': 'no-cache'
                    }
                });
                const csvText = await response.text();

                Papa.parse(csvText, {
                    header: true,
                    skipEmptyLines: true,
                    complete: (results) => {
                        let parsedData = results.data;
                        if (transformFn) {
                            parsedData = transformFn(parsedData);
                        }
                        setData(parsedData);
                        setLoading(false);
                    },
                    error: (err) => {
                        console.error('CSV Parse Error:', err);
                        setError(err);
                        setLoading(false);
                    }
                });
            } catch (err) {
                console.error('Fetch Error:', err);
                setError(err);
                setLoading(false);
            }
        };

        if (url) {
            fetchData();
        }
    }, [url]);

    return { data, loading, error };
};

export default useCSVData;
