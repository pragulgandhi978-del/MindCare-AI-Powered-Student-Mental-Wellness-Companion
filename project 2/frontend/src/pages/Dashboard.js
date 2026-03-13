import React, { useEffect, useState } from 'react';
import axios from 'axios';
import MoodForm from '../components/MoodForm';
import StudyForm from '../components/StudyForm';
import AIChat from '../components/AIChat';

const Dashboard = () => {
  const [moods, setMoods] = useState([]);
  const [studies, setStudies] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      const token = localStorage.getItem('token');
      if (!token) {
        window.location.href = '/login';
        return;
      }
      try {
        const moodRes = await axios.get('http://localhost:5000/api/mood', {
          headers: { Authorization: `Bearer ${token}` }
        });
        setMoods(moodRes.data);

        const studyRes = await axios.get('http://localhost:5000/api/study', {
          headers: { Authorization: `Bearer ${token}` }
        });
        setStudies(studyRes.data);
      } catch (err) {
        console.error('Failed to fetch data:', err);
      }
    };
    fetchData();
  }, []);

  return (
    <div>
      <h1>Dashboard</h1>
      <section>
        <h2>Log Your Mood</h2>
        <MoodForm />
      </section>
      <section>
        <h2>Your Mood History</h2>
        <ul>
          {moods.map(mood => (
            <li key={mood._id}>
              <strong>{mood.mood}</strong> - Intensity: {mood.intensity} - {mood.journal}
            </li>
          ))}
        </ul>
      </section>
      <section>
        <h2>Plan Your Study</h2>
        <StudyForm />
      </section>
      <section>
        <h2>Your Study Plans</h2>
        <ul>
          {studies.map(study => (
            <li key={study._id}>
              <strong>{study.title}</strong> - {study.subject} - {new Date(study.date).toLocaleString()} - {study.duration} min
            </li>
          ))}
        </ul>
      </section>
      <section>
        <h2>AI Wellness Assistant</h2>
        <AIChat />
      </section>
    </div>
  );
};

export default Dashboard;