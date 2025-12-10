import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

function StudentList() {
  const [students, setStudents] = useState([])
  const [search, setSearch] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()

  useEffect(() => {
    fetchStudents()
  }, [])

  const fetchStudents = async (searchTerm = '') => {
    const token = localStorage.getItem('token')
    
    if (!token) {
      setError('Please login first')
      navigate('/')
      return
    }

    try {
      setLoading(true)
      setError('')
      
      const url = searchTerm 
        ? `http://localhost:5000/students?search=${searchTerm}`
        : 'http://localhost:5000/students'
      
      const response = await fetch(url, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      })

      console.log('Response status:', response.status)

      if (response.status === 401 || response.status === 403) {
        setError('Session expired. Please login again.')
        localStorage.removeItem('token')
        setTimeout(() => navigate('/'), 2000)
        return
      }

      const data = await response.json()
      console.log('Fetched data:', data)
      
      if (response.ok) {
        // Make sure data is an array
        if (Array.isArray(data)) {
          setStudents(data)
        } else {
          console.error('Data is not an array:', data)
          setStudents([])
          setError('Invalid data format received')
        }
      } else {
        setError(data.error || 'Failed to fetch students')
        setStudents([])
      }
    } catch (error) {
      console.error('Error fetching students:', error)
      setError('Network error. Please check if backend is running.')
      setStudents([])
    } finally {
      setLoading(false)
    }
  }

  const handleSearch = (e) => {
    const value = e.target.value
    setSearch(value)
    fetchStudents(value)
  }

  if (loading) {
    return (
      <div className="container mt-5">
        <h2>Loading students...</h2>
      </div>
    )
  }

  return (
    <div className="container mt-5">
      <h2 className="mb-4">Student List</h2>
      
      {error && (
        <div className="alert alert-danger" role="alert">
          {error}
        </div>
      )}
      
      <div className="mb-3">
        <input
          type="text"
          className="form-control"
          placeholder="Search by name or email..."
          value={search}
          onChange={handleSearch}
        />
      </div>
      
      <div className="table-responsive">
        <table className="table table-striped table-hover">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Age</th>
              <th>Email</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {!students || students.length === 0 ? (
              <tr>
                <td colSpan="5" className="text-center">
                  No students found. Create your first student!
                </td>
              </tr>
            ) : (
              students.map((student) => (
                <tr key={student.id}>
                  <td>{student.id}</td>
                  <td>{student.name}</td>
                  <td>{student.age}</td>
                  <td>{student.email}</td>
                  <td>
                    <button 
                      className="btn btn-sm btn-info"
                      onClick={() => navigate(`/student/${student.id}`)}
                    >
                      View
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
      
      <button className="btn btn-secondary" onClick={() => navigate('/landing')}>
        Back to Home
      </button>
    </div>
  )
}

export default StudentList
