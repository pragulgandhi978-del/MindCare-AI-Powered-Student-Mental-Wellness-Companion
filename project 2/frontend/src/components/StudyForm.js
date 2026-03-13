import React, { useState } from 'react';
import axios from 'axios';

const StudyForm = () => {
  const [form, setForm] = useState({ title: '', description: '', subject: '', date: '', duration: '' });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem('token');
    try {
      await axios.post('http://localhost:5000/api/study', form, {
        headers: { Authorization: `Bearer ${token}` }
      });
      alert('Study plan added successfully!');
      setForm({ title: '', description: '', subject: '', date: '', duration: '' });
    } catch (err) {
      alert('Failed to add study plan: ' + (err.response?.data?.error || 'Unknown error'));
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <label>Title:</label>
      <input name="title" placeholder="Study Session Title" onChange={handleChange} value={form.title} required />
      <label>Description:</label>
      <input name="description" placeholder="Brief description" onChange={handleChange} value={form.description} />
      <label>Subject:</label>
      <input name="subject" placeholder="e.g., Math, History" onChange={handleChange} value={form.subject} />
      <label>Date & Time:</label>
      <input name="date" type="datetime-local" onChange={handleChange} value={form.date} required />
      <label>Duration (minutes):</label>
      <input name="duration" type="number" placeholder="60" onChange={handleChange} value={form.duration} />
      <button type="submit">Add Study Plan</button>
    </form>
  );
};

export default StudyForm;