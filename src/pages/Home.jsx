import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Home = () => {
  const { user } = useAuth();
  
  const featuredJobs = [
    {
      id: 1,
      title: 'Senior Frontend Developer',
      company: 'TechCorp Inc.',
      location: 'Remote',
      type: 'Full-time',
      salary: '$90,000 - $120,000',
      description: 'We are looking for an experienced Frontend Developer to join our team. You will be responsible for building user interfaces and implementing features.',
      skills: ['React', 'TypeScript', 'CSS', 'Redux']
    },
    {
      id: 2,
      title: 'UX/UI Designer',
      company: 'DesignHub',
      location: 'New York, NY',
      type: 'Full-time',
      salary: '$80,000 - $110,000',
      description: 'Join our design team to create beautiful and intuitive user experiences for our products.',
      skills: ['Figma', 'Sketch', 'UI/UX', 'Prototyping']
    },
    {
      id: 3,
      title: 'Backend Engineer',
      company: 'DataSystems',
      location: 'San Francisco, CA',
      type: 'Full-time',
      salary: '$100,000 - $140,000',
      description: 'Looking for a skilled Backend Engineer to develop and maintain our server infrastructure.',
      skills: ['Node.js', 'Python', 'MongoDB', 'AWS']
    }
  ];

  return (
    <div className="fade-in">
      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <div className="hero-content">
            <h1>Find Your Dream Job Today</h1>
            <p>
              Connect with top employers and find the perfect job that matches your skills and experience.
              Join thousands of professionals who found their dream jobs with us.
            </p>
            <div className="cta-buttons">
              <Link to="/jobs" className="btn btn-primary">
                Find Jobs
              </Link>
              {!user && (
                <Link to="/register" className="btn btn-outline">
                  Post a Job
                </Link>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Featured Jobs Section */}
      <section className="job-listings">
        <div className="container">
          <div className="section-title">
            <h2>Featured Jobs</h2>
            <p>Browse through our latest job postings</p>
          </div>
          
          <div className="job-grid">
            {featuredJobs.map((job) => (
              <div key={job.id} className="job-card">
                <h3 className="job-title">{job.title}</h3>
                <span className="job-company">{job.company}</span>
                <div className="job-location">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <span>{job.location}</span>
                  <span className="ml-2 text-sm text-gray-500">• {job.type}</span>
                </div>
                <p className="job-description">
                  {job.description}
                </p>
                <div className="job-tags">
                  {job.skills.map((skill, index) => (
                    <span key={index} className="tag">{skill}</span>
                  ))}
                </div>
                <div className="flex justify-between items-center mt-4">
                  <span className="text-sm font-medium text-gray-700">{job.salary}</span>
                  <Link to={`/jobs/${job.id}`} className="text-primary hover:underline text-sm font-medium">
                    View Details
                  </Link>
                </div>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-8">
            <Link to="/jobs" className="btn btn-outline">
              View All Jobs
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-gray-50">
        <div className="container">
          <div className="section-title">
            <h2>Why Choose Us</h2>
            <p>We make job searching and hiring simple and effective</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
            {[
              {
                icon: (
                  <svg className="w-12 h-12 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M12 16h.01M16 12h.01M12 12h.01" />
                  </svg>
                ),
                title: "Wide Range of Jobs",
                description: "Access thousands of job listings across various industries and experience levels."
              },
              {
                icon: (
                  <svg className="w-12 h-12 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                ),
                title: "Verified Employers",
                description: "Connect with trusted companies and verified employers in your field."
              },
              {
                icon: (
                  <svg className="w-12 h-12 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                ),
                title: "Quick & Easy",
                description: "Simple application process and quick response times from employers."
              }
            ].map((feature, index) => (
              <div key={index} className="bg-white p-6 rounded-lg shadow-sm text-center">
                <div className="flex justify-center mb-4">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-primary text-white">
        <div className="container text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to take the next step?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Join thousands of professionals who found their dream jobs with us
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link to="/jobs" className="btn bg-white text-primary hover:bg-gray-100">
              Browse Jobs
            </Link>
            {!user && (
              <Link to="/register" className="btn btn-outline border-white text-white hover:bg-white hover:text-primary">
                Create Account
              </Link>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;