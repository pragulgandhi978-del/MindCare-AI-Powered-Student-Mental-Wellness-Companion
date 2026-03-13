import React, { useState } from 'react';
import axios from 'axios';

const AIChat = () => {
  const [prompt, setPrompt] = useState('');
  const [response, setResponse] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const token = localStorage.getItem('token');
    try {
      const res = await axios.post('http://localhost:5000/api/ai/recommend', { prompt }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setResponse(res.data.recommendation);
    } catch (err) {
      setResponse('Sorry, I couldn\'t get a recommendation right now. Please try again later.');
    }
    setLoading(false);
  };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <label>Ask for wellness advice:</label>
        <input value={prompt} onChange={(e) => setPrompt(e.target.value)} placeholder="e.g., How to reduce stress?" required />
        <button type="submit" disabled={loading}>{loading ? 'Getting advice...' : 'Get Recommendation'}</button>
      </form>
      {response && (
        <div style={{ marginTop: '20px', padding: '10px', backgroundColor: '#e8f5e8', borderRadius: '4px' }}>
          <strong>AI Recommendation:</strong>
          <p>{response}</p>
        </div>
      )}
    </div>
  );
};

export default AIChat;