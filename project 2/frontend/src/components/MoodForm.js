import React, { useState } from 'react';
import axios from 'axios';

const MoodForm = () => {
  const [form, setForm] = useState({ mood: '', intensity: 5, journal: '' });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem('token');
    try {
      await axios.post('http://localhost:5000/api/mood', form, {
        headers: { Authorization: `Bearer ${token}` }
      });
      alert('Mood logged successfully!');
      setForm({ mood: '', intensity: 5, journal: '' });
    } catch (err) {
      alert('Failed to log mood: ' + (err.response?.data?.error || 'Unknown error'));
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <label>How are you feeling?</label>
      <select name="mood" onChange={handleChange} value={form.mood} required>
        <option value="">Select Mood</option>
        <option value="happy">Happy</option>
        <option value="sad">Sad</option>
        <option value="anxious">Anxious</option>
        <option value="stressed">Stressed</option>
        <option value="calm">Calm</option>
        <option value="excited">Excited</option>
        <option value="tired">Tired</option>
      </select>
      <label>Intensity (1-10):</label>
      <input name="intensity" type="number" min="1" max="10" onChange={handleChange} value={form.intensity} required />
      <label>Journal Entry (optional):</label>
      <textarea name="journal" placeholder="Write about your day..." onChange={handleChange} value={form.journal}></textarea>
      <button type="submit">Log Mood</button>
    </form>
  );
};

export default MoodForm;