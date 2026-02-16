import { useState } from 'react';

const StudentComponent = ({ name, course, year, email }) => {
  const [isEnrolled, setIsEnrolled] = useState(true);
  const [displayMode, setDisplayMode] = useState('card');

  const toggleEnrollment = () => {
    setIsEnrolled(!isEnrolled);
  };

  const toggleDisplayMode = () => {
    setDisplayMode(displayMode === 'card' ? 'list' : 'card');
  };

  const studentData = {
    name,
    course,
    year,
    email,
    status: isEnrolled ? 'Active' : 'Inactive'
  };

  return (
    <div className="col-md-6 col-lg-4 mb-4">
      <div className={`card student-card h-100 shadow-sm ${isEnrolled ? 'border-primary' : 'border-secondary'}`}>
        <div className="card-header bg-transparent">
          <div className="d-flex justify-content-between align-items-center">
            <span className={`badge ${isEnrolled ? 'bg-success' : 'bg-secondary'}`}>
              {isEnrolled ? 'Enrolled' : 'Not Enrolled'}
            </span>
            <button 
              className="btn btn-sm btn-outline-secondary"
              onClick={toggleDisplayMode}
            >
              <i className={`bi ${displayMode === 'card' ? 'bi-list' : 'bi-grid'}`}></i>
            </button>
          </div>
        </div>
        <div className="card-body">
          {displayMode === 'card' ? (
            <>
              <div className="text-center mb-3">
                <div className="avatar-circle mx-auto mb-3">
                  <i className="bi bi-person-fill fs-1"></i>
                </div>
                <h5 className="card-title mb-0">{name}</h5>
                <small className="text-muted">{email}</small>
              </div>
              <ul className="list-group list-group-flush">
                <li className="list-group-item d-flex justify-content-between">
                  <span><i className="bi bi-book me-2"></i>Course:</span>
                  <strong>{course}</strong>
                </li>
                <li className="list-group-item d-flex justify-content-between">
                  <span><i className="bi bi-calendar me-2"></i>Year:</span>
                  <strong>{year}</strong>
                </li>
              </ul>
            </>
          ) : (
            <div className="d-flex justify-content-between align-items-center">
              <div>
                <h6 className="mb-0">{name}</h6>
                <small className="text-muted">{course} - Year {year}</small>
              </div>
              <span className={`badge ${isEnrolled ? 'bg-success' : 'bg-secondary'}`}>
                {isEnrolled ? 'Active' : 'Inactive'}
              </span>
            </div>
          )}
        </div>
        <div className="card-footer bg-transparent">
          <button 
            className={`btn w-100 ${isEnrolled ? 'btn-outline-danger' : 'btn-outline-success'}`}
            onClick={toggleEnrollment}
          >
            <i className={`bi ${isEnrolled ? 'bi-x-circle' : 'bi-check-circle'} me-2`}></i>
            {isEnrolled ? 'Unenroll' : 'Enroll'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default StudentComponent;
