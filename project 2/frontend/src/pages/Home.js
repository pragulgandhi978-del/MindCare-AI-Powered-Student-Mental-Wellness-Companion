import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div>
      <h1>Welcome to MindCare+</h1>
      <p>Your AI-Powered Student Mental Wellness Companion</p>
      <p>Track your mood, plan your studies, and get personalized wellness advice.</p>
      <div style={{ marginTop: '20px' }}>
        <Link to="/register" style={{ marginRight: '10px' }}>
          <button>Get Started</button>
        </Link>
        <Link to="/login">
          <button>Login</button>
        </Link>
      </div>
    </div>
  );
};

export default Home;