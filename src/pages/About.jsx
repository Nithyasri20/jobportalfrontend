import { Link } from 'react-router-dom';
import './About.css';

const About = () => {
  // Sample team data - replace with your actual team members
  const teamMembers = [
    {
      id: 1,
      name: 'John Doe',
      role: 'CEO & Founder',
      bio: 'Passionate about connecting talent with opportunity and building innovative solutions.',
      image: 'https://randomuser.me/api/portraits/men/32.jpg'
    },
    {
      id: 2,
      name: 'Jane Smith',
      role: 'Head of Product',
      bio: 'Dedicated to creating user-centric experiences that make job searching easier.',
      image: 'https://randomuser.me/api/portraits/women/44.jpg'
    },
    {
      id: 3,
      name: 'Alex Johnson',
      role: 'Lead Developer',
      bio: 'Tech enthusiast who loves building scalable and efficient web applications.',
      image: 'https://randomuser.me/api/portraits/men/46.jpg'
    }
  ];

  return (
    <div className="about-container">
      <header className="about-header">
        <h1 className="about-title">About JobPortal</h1>
        <p className="about-subtitle">
          Empowering job seekers and employers to connect, grow, and succeed together in the modern workforce.
        </p>
      </header>

      <div className="about-content">
        <section className="about-section">
          <h2>Our Story</h2>
          <p>
            Founded in 2023, JobPortal was born out of a simple idea: to make the job search process more human, more efficient, 
            and more rewarding for everyone involved. We understand that finding the right job or the right candidate is about 
            more than just matching skills to requirements—it's about finding the perfect fit.
          </p>
          <p>
            What started as a small team of passionate professionals has grown into a platform that serves thousands of job seekers 
            and employers every day. We're proud of how far we've come, but we're even more excited about where we're going.
          </p>
        </section>

        <section className="about-section">
          <h2>Our Mission</h2>
          <p>
            Our mission is to transform the way people find jobs and companies find talent. We believe that everyone deserves 
            meaningful work and that every company deserves to find the perfect candidate. By leveraging technology and human 
            insight, we're creating a more connected and efficient job market.
          </p>
        </section>

        <section className="about-section">
          <h2>Our Values</h2>
          <ul className="values-list">
            <li className="value-item">
              <div className="value-icon">💡</div>
              <div className="value-text">
                <h3>Innovation</h3>
                <p>We're constantly pushing boundaries to create better solutions for job seekers and employers alike.</p>
              </div>
            </li>
            <li className="value-item">
              <div className="value-icon">🤝</div>
              <div className="value-text">
                <h3>Integrity</h3>
                <p>We believe in transparency, honesty, and doing what's right for our community.</p>
              </div>
            </li>
            <li className="value-item">
              <div className="value-icon">🌍</div>
              <div className="value-text">
                <h3>Inclusivity</h3>
                <p>We're committed to creating opportunities for people from all walks of life.</p>
              </div>
            </li>
            <li className="value-item">
              <div className="value-icon">🚀</div>
              <div className="value-text">
                <h3>Excellence</h3>
                <p>We strive for the highest standards in everything we do, every single day.</p>
              </div>
            </li>
          </ul>
        </section>

        <section className="team-section">
          <h2>Meet Our Team</h2>
          <p className="about-subtitle" style={{ marginBottom: '3rem' }}>
            The passionate people behind JobPortal
          </p>
          <div className="team-grid">
            {teamMembers.map(member => (
              <div key={member.id} className="team-member">
                <img 
                  src={member.image} 
                  alt={member.name} 
                  className="team-image"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = 'https://via.placeholder.com/300x200?text=Team+Member';
                  }}
                />
                <div className="team-info">
                  <h3 className="team-name">{member.name}</h3>
                  <p className="team-role">{member.role}</p>
                  <p className="team-bio">{member.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="cta-section">
          <h2 className="cta-title">Ready to find your dream job?</h2>
          <p className="cta-text">
            Join thousands of professionals who've found their perfect match through JobPortal. 
            Create your profile and start your journey today.
          </p>
          <Link to="/register" className="cta-button">
            Get Started
          </Link>
        </section>
      </div>
    </div>
  );
};

export default About;