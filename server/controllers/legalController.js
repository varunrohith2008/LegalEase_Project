import Session from '../models/Session.js';
import Anthropic from '@anthropic-ai/sdk';

const anthropic = new Anthropic({
    apiKey: process.env.ANTHROPIC_API_KEY || 'dummy_key',
});

export const analyzeProblem = async (req, res) => {
    try {
        const { problemStatement } = req.body;

        if (!problemStatement) {
            return res.status(400).json({ message: 'Problem statement is required' });
        }

        const systemPrompt = `You are a legal assistant for citizens. 
The user will provide a problem they are facing.
Your response MUST be ONLY a strict JSON array of exactly 4 suggestion objects.
Each object must have the following keys:
- "title": A short title for the legal pathway.
- "description": A brief description of what this pathway entails.
- "complexity": string (Low, Medium, High).
- "estimatedTime": string (e.g. "1-2 weeks").
Do not include any other text, markdown formatting other than the JSON, or explanations. Just the JSON array.`;

        const response = await anthropic.messages.create({
            model: 'claude-3-haiku-20240307',
            max_tokens: 1000,
            system: systemPrompt,
            messages: [{ role: 'user', content: problemStatement }],
        });

        let suggestions = [];
        try {
            const content = response.content[0].text;
            const jsonStart = content.indexOf('[');
            const jsonEnd = content.lastIndexOf(']') + 1;
            const jsonStr = content.substring(jsonStart, jsonEnd);
            suggestions = JSON.parse(jsonStr);
        } catch (parseError) {
            console.error('Failed to parse Claude response:', response.content[0].text);
            return res.status(500).json({ message: 'Failed to process AI response' });
        }

        const session = await Session.create({
            userId: req.user._id,
            problemStatement,
            aiSuggestions: suggestions,
        });

        res.status(201).json(session);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

export const getFullDetails = async (req, res) => {
    try {
        const { sessionId } = req.params;
        const { selectedSuggestionTitle } = req.body;

        const session = await Session.findById(sessionId);

        if (!session) {
            return res.status(404).json({ message: 'Session not found' });
        }

        if (session.userId.toString() !== req.user._id.toString()) {
            return res.status(401).json({ message: 'Not authorized for this session' });
        }

        const systemPrompt = `You are a legal assistant. 
The user had this problem: "${session.problemStatement}".
They selected this pathway: "${selectedSuggestionTitle}".
Provide a detailed breakdown in strict JSON format.
The JSON must be an object with these keys:
- "steps": an array of strings detailing the step-by-step procedures.
- "requiredDocuments": an array of strings listing required documents.
- "citizenRights": an array of strings outlining the citizen's rights in this scenario.
Do not include any other text or markdown formatting. Just the JSON object.`;

        const response = await anthropic.messages.create({
            model: 'claude-3-haiku-20240307',
            max_tokens: 1500,
            system: systemPrompt,
            messages: [{ role: 'user', content: `Give me details for: ${selectedSuggestionTitle}` }],
        });

        let details = {};
        try {
            const content = response.content[0].text;
            const jsonStart = content.indexOf('{');
            const jsonEnd = content.lastIndexOf('}') + 1;
            const jsonStr = content.substring(jsonStart, jsonEnd);
            details = JSON.parse(jsonStr);
        } catch (parseError) {
            console.error('Failed to parse Claude details response:', response.content[0].text);
            return res.status(500).json({ message: 'Failed to process AI details response' });
        }

        session.fullDetails = details;
        await session.save();

        res.json(session);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

export const getUserSessions = async (req, res) => {
    try {
        const sessions = await Session.find({ userId: req.user._id })
            .populate('userId', 'name email')
            .sort({ createdAt: -1 });
        res.json(sessions);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

export const markSessionAsRead = async (req, res) => {
    try {
        const { sessionId } = req.params;
        const session = await Session.findById(sessionId);

        if (!session) {
            return res.status(404).json({ message: 'Session not found' });
        }

        if (session.userId.toString() !== req.user._id.toString()) {
            return res.status(401).json({ message: 'Not authorized for this session' });
        }

        session.status = 'read';
        await session.save();

        res.json(session);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

export const deleteSession = async (req, res) => {
    try {
        const { sessionId } = req.params;
        const session = await Session.findById(sessionId);

        if (!session) {
            return res.status(404).json({ message: 'Session not found' });
        }

        if (session.userId.toString() !== req.user._id.toString()) {
            return res.status(401).json({ message: 'Not authorized to delete' });
        }

        await session.deleteOne();
        res.json({ message: 'Session removed' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};
