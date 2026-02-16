import { Link } from 'react-router-dom';


const Home = () => {
  const features = [
    {
      icon: 'bi-people',
      title: 'Student Management',
      description: 'View and manage student information with ease',
      color: 'primary'
    },
    {
      icon: 'bi-cloud-download',
      title: 'API Integration',
      description: 'Fetch real data from external APIs',
      color: 'success'
    },
    {
      icon: 'bi-router',
      title: 'Client-Side Routing',
      description: 'Fast navigation between pages',
      color: 'info'
    }
  ];

  const sampleStudents = [
    { name: 'John Smith', course: 'Computer Science', year: '3rd Year', email: 'john.smith@university.edu' },
    { name: 'Sarah Johnson', course: 'Information Technology', year: '2nd Year', email: 'sarah.j@university.edu' },
    { name: 'Michael Brown', course: 'Software Engineering', year: '4th Year', email: 'm.brown@university.edu' }
  ];

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero-section bg-gradient py-5 mb-5">
        <div className="container text-center">
          <h1 className="display-4 fw-bold mb-3">
            <i className="bi bi-mortarboard-fill me-3"></i>
            Welcome to Student Info App
          </h1>
          <p className="lead text-muted mb-4">
            A modern React application demonstrating component usage, props, state, routing, and API integration
          </p>
          <Link to="/students" className="btn btn-light btn-lg px-5">
            <i className="bi bi-arrow-right me-2"></i>
            View Students
          </Link>
        </div>
      </section>

      {/* Features Section */}
      <section className="container mb-5">
        <h2 className="text-center mb-4">Features</h2>
        <div className="row g-4">
          {features.map((feature, index) => (
            <div key={index} className="col-md-4">
              <div className="card h-100 border-0 shadow-sm feature-card">
                <div className="card-body text-center p-4">
                  <div className={`feature-icon bg-${feature.color} bg-opacity-10 rounded-circle mb-3`}>
                    <i className={`bi ${feature.icon} fs-1 text-${feature.color}`}></i>
                  </div>
                  <h5 className="card-title">{feature.title}</h5>
                  <p className="card-text text-muted">{feature.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Sample Students Preview */}
      <section className="container mb-5">
        <h2 className="text-center mb-4">Sample Students</h2>
        <p className="text-center text-muted mb-4">
          Preview of student data passed through components
        </p>
        <div className="row justify-content-center">
          {sampleStudents.map((student, index) => (
            <div key={index} className="col-md-4 mb-3">
              <div className="card border-0 shadow-sm">
                <div className="card-body">
                  <h5 className="card-title">
                    <i className="bi bi-person-circle me-2"></i>
                    {student.name}
                  </h5>
                  <p className="card-text mb-1">
                    <i className="bi bi-book me-2"></i>
                    {student.course}
                  </p>
                  <p className="card-text">
                    <i className="bi bi-calendar me-2"></i>
                    {student.year}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Tech Stack Section */}
      <section className="bg-light py-5">
        <div className="container text-center">
          <h2 className="mb-4">Built With</h2>
          <div className="d-flex justify-content-center gap-4 flex-wrap">
            <span className="badge bg-primary fs-6">React</span>
            <span className="badge bg-info fs-6">React Router</span>
            <span className="badge bg-success fs-6">Bootstrap 5</span>
            <span className="badge bg-warning text-dark fs-6">Vite</span>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
