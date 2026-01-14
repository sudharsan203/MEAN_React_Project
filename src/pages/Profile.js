import React, { useState, useEffect } from 'react';
import { authAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';
import './Pages.css';

const Profile = () => {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const { user } = useAuth();

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const response = await authAPI.getProfile();
      setProfile(response.data.data);
    } catch (err) {
      setError('Failed to load profile');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>Loading profile...</p>
      </div>
    );
  }

  if (error) {
    return <div className="error-message">{error}</div>;
  }

  return (
    <div className="profile-container">
      <div className="profile-card">
        <h2>Profile Details</h2>
        <div className="profile-info">
          <div className="profile-item">
            <strong>Name:</strong>
            <span>{profile?.name}</span>
          </div>
          <div className="profile-item">
            <strong>Email:</strong>
            <span>{profile?.email}</span>
          </div>
          <div className="profile-item">
            <strong>Role:</strong>
            <span className={`role-badge ${profile?.role}`}>
              {profile?.role?.toUpperCase()}
            </span>
          </div>
          <div className="profile-item">
            <strong>Member Since:</strong>
            <span>{new Date(profile?.createdAt).toLocaleDateString()}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
