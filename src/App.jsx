import { useState } from 'react'
import './App.css'

const initialFormValues = {
  fullName: '',
  email: '',
  password: '',
  confirmPassword: '',
  theme: 'system',
  notifications: true,
}

function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

function App() {
  const [formValues, setFormValues] = useState(initialFormValues)
  const [errors, setErrors] = useState({})
  const [successMessage, setSuccessMessage] = useState('')

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target
    const nextValue = type === 'checkbox' ? checked : value

    setFormValues((previousValues) => ({
      ...previousValues,
      [name]: nextValue,
    }))

    setErrors((previousErrors) => ({
      ...previousErrors,
      [name]: undefined,
    }))

    if (successMessage) {
      setSuccessMessage('')
    }
  }

  const validateFields = () => {
    const nextErrors = {}

    if (!formValues.fullName.trim()) {
      nextErrors.fullName = 'Full name is required.'
    }

    if (!formValues.email.trim()) {
      nextErrors.email = 'Email is required.'
    } else if (!validateEmail(formValues.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.'
    }

    if (formValues.password.length < 8) {
      nextErrors.password = 'Password must be at least 8 characters.'
    }

    if (formValues.confirmPassword !== formValues.password) {
      nextErrors.confirmPassword = 'Passwords do not match.'
    }

    return nextErrors
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    const nextErrors = validateFields()
    setErrors(nextErrors)

    if (Object.keys(nextErrors).length > 0) {
      setSuccessMessage('')
      return
    }

    setSuccessMessage(`Settings saved for ${formValues.fullName.trim()}.`)
  }

  return (
    <main className="app-shell">
      <section className="settings-card" aria-labelledby="settings-title">
        <header className="settings-header">
          <p className="eyebrow">Account preferences</p>
          <h1 id="settings-title">Settings</h1>
          <p className="settings-description">
            Update your profile details and tailor your experience with a few quick changes.
          </p>
        </header>

        <form className="settings-form" onSubmit={handleSubmit} noValidate>
          <div className="form-grid">
            <div className="form-field">
              <label htmlFor="fullName">Full Name</label>
              <input
                id="fullName"
                name="fullName"
                type="text"
                value={formValues.fullName}
                onChange={handleChange}
                aria-invalid={Boolean(errors.fullName)}
                aria-describedby={errors.fullName ? 'fullName-error' : undefined}
                placeholder="Jane Doe"
              />
              {errors.fullName ? (
                <p id="fullName-error" className="error-message" role="alert">
                  {errors.fullName}
                </p>
              ) : null}
            </div>

            <div className="form-field">
              <label htmlFor="email">Email</label>
              <input
                id="email"
                name="email"
                type="email"
                value={formValues.email}
                onChange={handleChange}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? 'email-error' : undefined}
                placeholder="jane@example.com"
              />
              {errors.email ? (
                <p id="email-error" className="error-message" role="alert">
                  {errors.email}
                </p>
              ) : null}
            </div>

            <div className="form-field">
              <label htmlFor="password">Password</label>
              <input
                id="password"
                name="password"
                type="password"
                value={formValues.password}
                onChange={handleChange}
                aria-invalid={Boolean(errors.password)}
                aria-describedby={errors.password ? 'password-error' : undefined}
                placeholder="Enter a password"
              />
              {errors.password ? (
                <p id="password-error" className="error-message" role="alert">
                  {errors.password}
                </p>
              ) : null}
            </div>

            <div className="form-field">
              <label htmlFor="confirmPassword">Confirm Password</label>
              <input
                id="confirmPassword"
                name="confirmPassword"
                type="password"
                value={formValues.confirmPassword}
                onChange={handleChange}
                aria-invalid={Boolean(errors.confirmPassword)}
                aria-describedby={errors.confirmPassword ? 'confirmPassword-error' : undefined}
                placeholder="Re-enter password"
              />
              {errors.confirmPassword ? (
                <p id="confirmPassword-error" className="error-message" role="alert">
                  {errors.confirmPassword}
                </p>
              ) : null}
            </div>

            <fieldset className="theme-fieldset">
              <legend>Theme</legend>
              <div className="radio-group" role="radiogroup" aria-label="Theme selector">
                {['light', 'dark', 'system'].map((themeOption) => (
                  <label key={themeOption} className="radio-option">
                    <input
                      type="radio"
                      name="theme"
                      value={themeOption}
                      checked={formValues.theme === themeOption}
                      onChange={handleChange}
                    />
                    <span>{themeOption.charAt(0).toUpperCase() + themeOption.slice(1)}</span>
                  </label>
                ))}
              </div>
            </fieldset>

            <div className="checkbox-field">
              <label className="checkbox-option">
                <input
                  name="notifications"
                  type="checkbox"
                  checked={formValues.notifications}
                  onChange={handleChange}
                />
                <span>Send me product updates and reminders</span>
              </label>
            </div>
          </div>

          <div className="form-actions">
            <button type="submit" className="submit-button">
              Save settings
            </button>
          </div>

          {successMessage ? (
            <p className="success-message" role="status">
              {successMessage}
            </p>
          ) : null}
        </form>
      </section>
    </main>
  )
}

export default App