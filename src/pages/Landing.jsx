import React from 'react'
import { useNavigate } from 'react-router-dom'
import Button from '../components/Button'
import './Landing.css'

function Landing() {
  const navigate = useNavigate()

  return (
    <div className="landing-container">
      <div className="landing-content">
        <h1 className="landing-heading">Welcome to PopX</h1>
        <p className="landing-subtitle">
          Lorem ipsum dolor sit amet,
          consectetur adipiscing elit.
        </p>
        <div className="landing-buttons">
          <Button
            label="Create Account"
            variant="primary"
            fullWidth={true}
            onClick={() => navigate('/signup')}
          />
          <Button
            label="Already Registered? Login"
            variant="secondary"
            fullWidth={true}
            onClick={() => navigate('/login')}
          />
        </div>
      </div>
    </div>
  )
}

export default Landing
