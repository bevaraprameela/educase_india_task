import React from 'react'
import './Profile.css'

function Profile() {
  return (
    <div className="profile-container">
      <div className="profile-card">
        <h1 className="profile-title">Account Settings</h1>

        <div className="profile-section">
          <div className="profile-image-wrapper">
            <div className="profile-image">
              <span className="profile-initials">MD</span>
            </div>
            <div className="profile-edit-icon">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M2 18H18M14.5 4.5L17 2M3 15V17H5L16 6L14 4L3 15Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
          </div>

          <div className="profile-info">
            <h2 className="profile-name">Marry Doe</h2>
            <p className="profile-email">Marry@gmail.com</p>
          </div>
        </div>

        <div className="profile-description">
          <p>
            Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam Erat, Sed Diam.
          </p>
        </div>
      </div>
    </div>
  )
}

export default Profile
