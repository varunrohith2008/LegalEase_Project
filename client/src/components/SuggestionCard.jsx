import React from 'react';
import PropTypes from 'prop-types';

const SuggestionCard = ({ title, description, complexity, estimatedTime, onSelect }) => {
    const complexityColors = {
        Low: 'bg-green-100 text-green-800',
        Medium: 'bg-yellow-100 text-yellow-800',
        High: 'bg-red-100 text-red-800',
    };

    const badgeColor = complexityColors[complexity] || 'bg-gray-100 text-gray-800';

    return (
        <div className="border rounded-lg p-5 shadow-sm hover:shadow-md transition cursor-pointer bg-white" onClick={() => onSelect(title)}>
            <div className="flex justify-between items-start mb-2">
                <h3 className="text-xl font-semibold text-gray-800">{title}</h3>
                <span className={`text-xs font-semibold px-2 py-1 rounded ${badgeColor}`}>
                    {complexity} Complexity
                </span>
            </div>
            <p className="text-gray-600 mb-4">{description}</p>
            <div className="text-sm font-medium text-gray-500">
                Estimated Time: {estimatedTime}
            </div>
            <button
                className="mt-4 w-full bg-blue-50 text-blue-600 py-2 rounded font-medium hover:bg-blue-100 transition"
            >
                View Full Details
            </button>
        </div>
    );
};

SuggestionCard.propTypes = {
    title: PropTypes.string.isRequired,
    description: PropTypes.string.isRequired,
    complexity: PropTypes.string,
    estimatedTime: PropTypes.string,
    onSelect: PropTypes.func.isRequired,
};

SuggestionCard.defaultProps = {
    complexity: 'Medium',
    estimatedTime: 'Unknown',
};

export default SuggestionCard;
