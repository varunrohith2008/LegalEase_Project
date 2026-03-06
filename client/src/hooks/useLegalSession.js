import { useState } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';

const API_URL = '/api/legal'; // Assuming Vite proxies /api to backend

const useLegalSession = () => {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const { user } = useAuth();

    const analyzeProblem = async (problemStatement) => {
        setLoading(true);
        setError(null);
        try {
            const config = {
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${user.token}`,
                },
            };
            const { data } = await axios.post(`${API_URL}/analyze`, { problemStatement }, config);
            return data;
        } catch (err) {
            setError(err.response?.data?.message || err.message);
            return null;
        } finally {
            setLoading(false);
        }
    };

    const getFullDetails = async (sessionId, selectedSuggestionTitle) => {
        setLoading(true);
        setError(null);
        try {
            const config = {
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${user.token}`,
                },
            };
            const { data } = await axios.post(`${API_URL}/${sessionId}/details`, { selectedSuggestionTitle }, config);
            return data;
        } catch (err) {
            setError(err.response?.data?.message || err.message);
            return null;
        } finally {
            setLoading(false);
        }
    };

    return { analyzeProblem, getFullDetails, loading, error };
};

export default useLegalSession;
