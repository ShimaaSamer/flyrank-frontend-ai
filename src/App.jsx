import { useState } from 'react'
import './App.css'

const initialForm = {
  name: '',
  email: '',
  password: '',
  confirmPassword: '',
  notifications: true,
  theme: 'dark',
}

function App() {
  const [formData, setFormData] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  const validateField = (name, value, nextFormData) => {
    switch (name) {
      case 'name':
        return value.trim().length >= 2 ? '' : 'Name must be at least 2 characters.'
      case 'email':
        return /.+@.+\..+/.test(value) ? '' : 'Please enter a valid email address.'
      case 'password':
        return value.length >= 8 ? '' : 'Password must be at least 8 characters.'
      case 'confirmPassword':
        return value === nextFormData.password ? '' : 'Passwords do not match.'
      default:
        return ''
    }
  }

  const validateForm = (data) => {
    const nextErrors = {}

    Object.entries(data).forEach(([key, value]) => {
      if (key === 'notifications' || key === 'theme') {
        return
      }

      const fieldError = validateField(key, value, data)
      if (fieldError) {
        nextErrors[key] = fieldError
      }
    })

    if (!data.password) {
      nextErrors.password = 'Password is required.'
    }

    if (!data.confirmPassword) {
      nextErrors.confirmPassword = 'Please confirm your password.'
    }

    return nextErrors
  }

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target
    const nextValue = type === 'checkbox' ? checked : value
    const nextFormData = { ...formData, [name]: nextValue }

    setFormData(nextFormData)
    setErrors((previousErrors) => ({
      ...previousErrors,
      [name]: validateField(name, nextValue, nextFormData),
    }))
    setSubmitted(false)
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const nextErrors = validateForm(formData)
    setErrors(nextErrors)

    if (Object.keys(nextErrors).length === 0) {
      setSubmitted(true)
    }
  }

  return (
    <div className="settings-page">
      <div className="settings-card">
        <div className="settings-header">
          <p className="eyebrow">Account preferences</p>
          <h1>Settings</h1>
          <p>Update your profile details and notification preferences.</p>
        </div>

        <form className="settings-form" onSubmit={handleSubmit} noValidate>
          <label className="field">
            <span>Full name</span>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Alex Morgan"
            />
            {errors.name && <small>{errors.name}</small>}
          </label>

          <label className="field">
            <span>Email address</span>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="alex@example.com"
            />
            {errors.email && <small>{errors.email}</small>}
          </label>

          <label className="field">
            <span>Password</span>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="••••••••"
            />
            {errors.password && <small>{errors.password}</small>}
          </label>

          <label className="field">
            <span>Confirm password</span>
            <input
              type="password"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              placeholder="Repeat password"
            />
            {errors.confirmPassword && <small>{errors.confirmPassword}</small>}
          </label>

          <label className="inline-field">
            <input
              type="checkbox"
              name="notifications"
              checked={formData.notifications}
              onChange={handleChange}
            />
            <span>Send me product updates and reminders</span>
          </label>

          <label className="field">
            <span>Theme</span>
            <select name="theme" value={formData.theme} onChange={handleChange}>
              <option value="light">Light</option>
              <option value="dark">Dark</option>
              <option value="system">System default</option>
            </select>
          </label>

          <button type="submit">Save settings</button>
          {submitted && <p className="success">Settings saved successfully.</p>}
        </form>
      </div>
    </div>
  )
}

export default App