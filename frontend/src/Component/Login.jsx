import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

function Login({ setAuth }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [errors, setErrors] = useState({})
  const navigate = useNavigate()

  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return emailRegex.test(email)
  }

  // const handleSubmit = async (e) => {
  //   e.preventDefault()
  //   const newErrors = {}

  //   if (!email) {
  //     newErrors.email = 'Email is required'
  //   } else if (!validateEmail(email)) {
  //     newErrors.email = 'Please enter a valid email address'
  //   }

  //   if (!password) {
  //     newErrors.password = 'Password is required'
  //   } else if (password.length < 6) {
  //     newErrors.password = 'Password must be at least 6 characters'
  //   }

  //   if (Object.keys(newErrors).length > 0) {
  //     setErrors(newErrors)
  //     return
  //   }

  //   try {
  //     const response = await fetch('http://localhost:5000/login', {
  //       method: 'POST',
  //       headers: { 'Content-Type': 'application/json' },
  //       body: JSON.stringify({ email, password })
  //     })

  //     const data = await response.json()

  //     if (response.ok) {
  //       setAuth(true)
  //       localStorage.setItem('user', JSON.stringify(data.user))
  //       navigate('/landing')
  //     } else {
  //       setErrors({ submit: data.error || 'Login failed' })
  //     }
  //   } catch (error) {
  //     console.error('Error during login:', error)
  //     setErrors({ submit: 'Network error. Please check your connection.' })
  //   }
  // }
  const handleSubmit = async (e) => {
  e.preventDefault();
  const newErrors = {};
  // basic validations...

  if (Object.keys(newErrors).length > 0) {
    setErrors(newErrors);
    return;
  }

  try {
    const response = await fetch('http://localhost:5000/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });

    const data = await response.json();

    if (response.ok) {
      localStorage.setItem('token', data.token);      // save JWT
      setAuth(true);
      navigate('/landing');
    } else {
      setErrors({ submit: data.error || 'Login failed' });
    }
  } catch (err) {
    setErrors({ submit: 'Network error' });
  }
};


  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-6">
          <div className="card">
            <div className="card-body">
              <h2 className="card-title text-center mb-4">Login</h2>
              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label className="form-label">Email *</label>
                  <input
                    type="email"
                    className={`form-control ${errors.email ? 'is-invalid' : ''}`}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                  />
                  {errors.email && <div className="invalid-feedback">{errors.email}</div>}
                </div>

                <div className="mb-3">
                  <label className="form-label">Password *</label>
                  <input
                    type="password"
                    className={`form-control ${errors.password ? 'is-invalid' : ''}`}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                  />
                  {errors.password && <div className="invalid-feedback">{errors.password}</div>}
                </div>

                {errors.submit && (
                  <div className="alert alert-danger" role="alert">
                    {errors.submit}
                  </div>
                )}

                <button type="submit" className="btn btn-primary w-100 mb-3">Login</button>
                
                <div className="text-center">
                  <p>Don't have an account? <a href="/signup" style={{color: '#667eea', cursor: 'pointer'}}>Sign up here</a></p>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Login
