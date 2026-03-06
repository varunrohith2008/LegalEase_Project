import React, { useEffect, useRef, useState } from 'react';
import { useParams, useLocation, useNavigate } from 'react-router-dom';
import useLegalSession from '../hooks/useLegalSession';

const DetailPage = () => {
    const { sessionId } = useParams();
    const location = useLocation();
    const navigate = useNavigate();
    const topRef = useRef(null);

    const selectedTitle = location.state?.selectedTitle;
    const { getFullDetails, loading, error } = useLegalSession();
    const [details, setDetails] = useState(null);

    useEffect(() => {
        // Scroll to top when component mounts
        if (topRef.current) {
            topRef.current.scrollIntoView({ behavior: 'smooth' });
        }

        if (!selectedTitle) {
            navigate('/dashboard');
            return;
        }

        const fetchDetails = async () => {
            const data = await getFullDetails(sessionId, selectedTitle);
            if (data && data.fullDetails) {
                setDetails(data.fullDetails);
            }
        };

        fetchDetails();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [sessionId, selectedTitle]);

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-50">
                <div className="text-xl font-semibold text-gray-500 animate-pulse">
                    Analyzing legal procedures with AI...
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="min-h-screen p-8 text-center flex flex-col items-center justify-center">
                <div className="bg-red-50 text-red-600 p-4 rounded-lg shadow">{error}</div>
                <button onClick={() => navigate('/dashboard')} className="mt-6 font-semibold border px-4 py-2 rounded text-blue-600 hover:bg-blue-50 transition">
                    Back to Dashboard
                </button>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 py-10 px-4 sm:px-6 lg:px-8">
            <div ref={topRef}></div>
            <div className="max-w-4xl mx-auto bg-white shadow-xl rounded-2xl overflow-hidden border border-gray-100">
                <div className="bg-blue-600 px-8 py-10 text-white relative">
                    <button onClick={() => navigate('/dashboard')} className="absolute top-6 left-8 text-blue-200 hover:text-white mb-4 transition font-semibold text-sm">
                        &larr; Back to Dashboard
                    </button>
                    <h1 className="text-4xl font-extrabold mt-6 leading-tight">{selectedTitle}</h1>
                    <p className="mt-3 text-blue-100 text-lg">Detailed Action Plan & Your Rights</p>
                </div>

                {details && (
                    <div className="p-10">
                        <section className="mb-10">
                            <h2 className="text-2xl font-bold text-gray-800 border-b pb-3 mb-6">Step-by-Step Procedures</h2>
                            <ol className="list-none space-y-4">
                                {details.steps?.map((step, idx) => (
                                    <li key={idx} className="flex gap-4 items-start bg-gray-50 p-4 rounded-lg border border-gray-100">
                                        <span className="flex-shrink-0 bg-blue-100 text-blue-600 font-bold w-8 h-8 rounded-full flex items-center justify-center">
                                            {idx + 1}
                                        </span>
                                        <span className="text-gray-700 font-medium leading-relaxed pt-1">{step}</span>
                                    </li>
                                ))}
                            </ol>
                        </section>

                        <section className="mb-10 bg-blue-50 p-8 rounded-xl border border-blue-100">
                            <h2 className="text-2xl font-bold text-blue-900 mb-6 flex items-center gap-2">
                                Required Documents
                            </h2>
                            <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {details.requiredDocuments?.map((doc, idx) => (
                                    <li key={idx} className="bg-white px-4 py-3 rounded-lg shadow-sm border border-blue-50 flex items-center gap-3 text-blue-900 font-medium">
                                        <svg className="w-5 h-5 text-blue-400" fill="currentColor" viewBox="0 0 20 20"><path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z" /><path fillRule="evenodd" d="M4 5a2 2 0 012-2 3 3 0 003 3h2a3 3 0 003-3 2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm3 4a1 1 0 000 2h.01a1 1 0 100-2H7zm3 0a1 1 0 000 2h3a1 1 0 100-2h-3zm-3 4a1 1 0 100 2h.01a1 1 0 100-2H7zm3 0a1 1 0 100 2h3a1 1 0 100-2h-3z" clipRule="evenodd" /></svg>
                                        {doc}
                                    </li>
                                ))}
                            </ul>
                        </section>

                        <section>
                            <h2 className="text-2xl font-bold text-emerald-800 border-b border-emerald-100 pb-3 mb-6">Your Citizen Rights</h2>
                            <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-8 shadow-inner shadow-emerald-50">
                                <ul className="space-y-4">
                                    {details.citizenRights?.map((right, idx) => (
                                        <li key={idx} className="flex gap-3 text-emerald-900 font-medium">
                                            <svg className="w-6 h-6 text-emerald-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                                            {right}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </section>
                    </div>
                )}
            </div>
        </div>
    );
};

export default DetailPage;
