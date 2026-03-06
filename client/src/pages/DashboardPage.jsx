import React, { useReducer, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import useLegalSession from '../hooks/useLegalSession';
import SuggestionCard from '../components/SuggestionCard';

const initialState = {
    problem: '',
    suggestions: [],
    sessionId: null,
};

function dashboardReducer(state, action) {
    switch (action.type) {
        case 'SET_PROBLEM':
            return { ...state, problem: action.payload };
        case 'SET_RESULTS':
            return {
                ...state,
                suggestions: action.payload.aiSuggestions,
                sessionId: action.payload._id
            };
        case 'RESET':
            return initialState;
        default:
            return state;
    }
}

const DashboardPage = () => {
    const [state, dispatch] = useReducer(dashboardReducer, initialState);
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const { analyzeProblem, loading, error } = useLegalSession();

    const handleTextChange = (e) => {
        dispatch({ type: 'SET_PROBLEM', payload: e.target.value });
    };

    const characterCount = useMemo(() => state.problem.length, [state.problem]);
    const isFormValid = useMemo(() => characterCount > 20, [characterCount]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!isFormValid) return;

        const data = await analyzeProblem(state.problem);
        if (data) {
            dispatch({ type: 'SET_RESULTS', payload: data });
        }
    };

    const handleSuggestionSelect = (title) => {
        navigate(`/session/${state.sessionId}/details`, { state: { selectedTitle: title } });
    };

    return (
        <div className="min-h-screen bg-gray-50 text-gray-800 font-sans">
            <header className="bg-white shadow">
                <div className="max-w-7xl mx-auto px-4 py-6 sm:px-6 lg:px-8 flex justify-between items-center">
                    <h1 className="text-3xl font-bold text-gray-900">LegalEase Dashboard</h1>
                    <div className="flex items-center gap-4">
                        <span className="text-gray-600 font-medium">Welcome, {user.name}</span>
                        <button onClick={logout} className="text-sm bg-red-50 text-red-600 px-3 py-1 rounded hover:bg-red-100 font-medium">
                            Logout
                        </button>
                    </div>
                </div>
            </header>

            <main className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
                {!state.sessionId ? (
                    <div className="bg-white rounded-xl shadow p-6 max-w-3xl mx-auto border border-gray-100">
                        <h2 className="text-xl font-bold mb-4 text-gray-800">Describe Your Legal Issue</h2>
                        {error && <div className="mb-4 text-red-600 bg-red-50 p-3 rounded">{error}</div>}
                        <form onSubmit={handleSubmit}>
                            <textarea
                                className="w-full border rounded-lg p-4 h-40 font-medium text-gray-700 focus:ring-2 focus:ring-blue-500 focus:outline-none resize-none shadow-sm"
                                placeholder="E.g., My landlord is evicting me without a proper 30-day notice..."
                                value={state.problem}
                                onChange={handleTextChange}
                            ></textarea>
                            <div className="flex justify-between items-center mt-3">
                                <span className={`text-sm font-semibold ${characterCount < 20 ? 'text-red-500' : 'text-green-600'}`}>
                                    {characterCount} chars {characterCount < 20 && '(Min 20 required)'}
                                </span>
                                <button
                                    type="submit"
                                    disabled={!isFormValid || loading}
                                    className="bg-blue-600 text-white px-8 py-2 rounded-lg font-bold shadow hover:bg-blue-700 disabled:opacity-50 transition"
                                >
                                    {loading ? 'Analyzing with AI...' : 'Analyze Problem'}
                                </button>
                            </div>
                        </form>
                    </div>
                ) : (
                    <div>
                        <div className="flex justify-between items-center mb-6">
                            <h2 className="text-2xl font-bold text-gray-800">Suggested Legal Pathways</h2>
                            <button
                                onClick={() => dispatch({ type: 'RESET' })}
                                className="text-blue-600 font-semibold hover:underline"
                            >
                                &larr; Start Over
                            </button>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {state.suggestions.map((sug, idx) => (
                                <SuggestionCard
                                    key={idx}
                                    title={sug.title}
                                    description={sug.description}
                                    complexity={sug.complexity}
                                    estimatedTime={sug.estimatedTime}
                                    onSelect={handleSuggestionSelect}
                                />
                            ))}
                        </div>
                    </div>
                )}
            </main>
        </div>
    );
};

export default DashboardPage;
