import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Input from '../components/Input'
import Button from '../components/Button'
import './Signup.css'

function Signup() {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    fullName: '',
    phoneNumber: '',
    email: '',
    password: '',
    companyName: '',
    isAgency: 'no'
  })

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSignup = (e) => {
    e.preventDefault()
    // Navigate to profile on signup
    navigate('/profile')
  }

  return (
    <div className="signup-container">
      <div className="signup-card">
        <h1 className="signup-title">Create your PopX account</h1>

        <form onSubmit={handleSignup} className="signup-form">
          <Input
            label="Full Name"
            type="text"
            placeholder="Enter your full name"
            name="fullName"
            value={formData.fullName}
            onChange={handleChange}
            required
          />
          <Input
            label="Phone Number"
            type="tel"
            placeholder="Enter your phone number"
            name="phoneNumber"
            value={formData.phoneNumber}
            onChange={handleChange}
            required
          />
          <Input
            label="Email Address"
            type="email"
            placeholder="Enter your email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
          />
          <Input
            label="Password"
            type="password"
            placeholder="Enter your password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            required
          />
          <Input
            label="Company Name"
            type="text"
            placeholder="Enter your company name"
            name="companyName"
            value={formData.companyName}
            onChange={handleChange}
            required={false}
          />

          <div className="radio-group">
            <label className="radio-label">Are you an Agency?</label>
            <div className="radio-options">
              <div className="radio-option">
                <input
                  type="radio"
                  id="agency-yes"
                  name="isAgency"
                  value="yes"
                  checked={formData.isAgency === 'yes'}
                  onChange={handleChange}
                />
                <label htmlFor="agency-yes">Yes</label>
              </div>
              <div className="radio-option">
                <input
                  type="radio"
                  id="agency-no"
                  name="isAgency"
                  value="no"
                  checked={formData.isAgency === 'no'}
                  onChange={handleChange}
                />
                <label htmlFor="agency-no">No</label>
              </div>
            </div>
          </div>

          <Button
            label="Create Account"
            variant="primary"
            fullWidth={true}
            onClick={handleSignup}
          />
        </form>
      </div>
    </div>
  )
}

export default Signup
