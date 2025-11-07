import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import AuthService from '@core/auth/authService';

const Callback: React.FC = () => {
  const navigate = useNavigate();
  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const code: string | null = urlParams.get('code');

    if (code) {
      AuthService.handleCallback(code).then(() => navigate('/'));
    }
  }, [navigate]);

  return <div>Loading...</div>;
};

export default Callback;
