import { useNavigate } from 'react-router-dom'

function LandingPage() {
  const navigate = useNavigate()

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-6 text-center">
          <h1 className="mb-5">Student Management System</h1>
          <div className="d-grid gap-3">
            <button 
              className="btn btn-primary btn-lg" 
              onClick={() => navigate('/create-student')}
            >
              Create Student
            </button>
            <button 
              className="btn btn-success btn-lg" 
              onClick={() => navigate('/student-list')}
            >
              Student List
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default LandingPage

