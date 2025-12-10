import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'

function StudentView() {
  const [student, setStudent] = useState(null)
  const { id } = useParams()
  const navigate = useNavigate()

  useEffect(() => {
    fetchStudent()
  }, [id])

  const fetchStudent = async () => {
  const token = localStorage.getItem('token');
  const response = await fetch(`http://localhost:5000/students/${id}`, {
    headers: {
      'Authorization': `Bearer ${token}`
    }
  });
  const data = await response.json();
  setStudent(data);
};


  if (!student) return <div className="container mt-5">Loading...</div>

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-6">
          <div className="card">
            <div className="card-body">
              <h2 className="card-title mb-4">Student Details</h2>
              <table className="table">
                <tbody>
                  <tr>
                    <th>ID:</th>
                    <td>{student.id}</td>
                  </tr>
                  <tr>
                    <th>Name:</th>
                    <td>{student.name}</td>
                  </tr>
                  <tr>
                    <th>Age:</th>
                    <td>{student.age}</td>
                  </tr>
                  <tr>
                    <th>Email:</th>
                    <td>{student.email}</td>
                  </tr>
                  <tr>
                    <th>Address:</th>
                    <td>{student.address}</td>
                  </tr>
                </tbody>
              </table>
              <button 
                className="btn btn-primary" 
                onClick={() => navigate('/student-list')}
              >
                Back to List
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default StudentView
