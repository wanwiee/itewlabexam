import { useState, useEffect } from 'react';
import StudentComponent from '../components/StudentComponent';
import { fetchUsers } from '../services/api';

const Students = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchUsers();
      setUsers(data);
    } catch (err) {
      setError('Failed to load users. Please try again later.');
      console.error('Error fetching users:', err);
    } finally {
      setLoading(false);
    }
  };

  const filteredUsers = users.filter(user =>
    user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const localStudents = [
    { name: 'John Smith', course: 'Computer Science', year: '3rd Year', email: 'john.smith@university.edu' },
    { name: 'Sarah Johnson', course: 'Information Technology', year: '2nd Year', email: 'sarah.j@university.edu' },
    { name: 'Michael Brown', course: 'Software Engineering', year: '4th Year', email: 'm.brown@university.edu' }
  ];

  return (
    <div className="students-page">
      <div className="container py-4">
        {/* Page Header */}
        <div className="text-center mb-5">
          <h1 className="fw-bold">
            <i className="bi bi-people-fill me-2"></i>
            Students Directory
          </h1>
          <p className="text-muted">
            View student information fetched from JSONPlaceholder API
          </p>
        </div>

        {/* Search Bar */}
        <div className="row mb-4">
          <div className="col-md-6 mx-auto">
            <div className="input-group">
              <span className="input-group-text">
                <i className="bi bi-search"></i>
              </span>
              <input
                type="text"
                className="form-control"
                placeholder="Search by name or email..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              {searchTerm && (
                <button
                  className="btn btn-outline-secondary"
                  type="button"
                  onClick={() => setSearchTerm('')}
                >
                  <i className="bi bi-x-lg"></i>
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="text-center py-5">
            <div className="spinner-border text-primary" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
            <p className="mt-3 text-muted">Loading students data...</p>
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className="alert alert-danger d-flex align-items-center" role="alert">
            <i className="bi bi-exclamation-triangle-fill me-2"></i>
            <div>
              {error}
              <button
                className="btn btn-sm btn-outline-danger ms-3"
                onClick={loadUsers}
              >
                Try Again
              </button>
            </div>
          </div>
        )}

        {/* API Users Section */}
        {!loading && !error && (
          <>
            <h4 className="mb-3">
              <i className="bi bi-cloud-download me-2"></i>
              API Users (from JSONPlaceholder)
            </h4>
            {filteredUsers.length > 0 ? (
              <div className="row mb-5">
                {filteredUsers.slice(0, 6).map((user) => (
                  <StudentComponent
                    key={user.id}
                    name={user.name}
                    course="Computer Science"
                    year="3rd Year"
                    email={user.email}
                  />
                ))}
              </div>
            ) : (
              <div className="text-center py-4 text-muted">
                <i className="bi bi-search fs-1"></i>
                <p>No users found matching your search</p>
              </div>
            )}
          </>
        )}

        {/* Local Students Section */}
        {!loading && !error && (
          <>
            <hr className="my-5" />
            <h4 className="mb-3">
              <i className="bi bi-person-plus me-2"></i>
              Local Students
            </h4>
            <div className="row">
              {localStudents.map((student, index) => (
                <StudentComponent
                  key={index}
                  name={student.name}
                  course={student.course}
                  year={student.year}
                  email={student.email}
                />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Students;
