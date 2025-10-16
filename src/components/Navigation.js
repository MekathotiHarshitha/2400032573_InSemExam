import React from 'react';
import { Link } from 'react-router-dom';

const Navigation = () => {
  return (
    <nav style={{ textAlign: 'center', padding: '20px' }}>
      <h2>EduSite</h2>
      <div>
        <ul style={{ 
          listStyle: 'none', 
          padding: 0, 
          display: 'flex', 
          justifyContent: 'center', 
          gap: '20px',
          margin: '20px 0'
        }}>
          <li>
            <Link to="/">Home</Link>
          </li>
          <li>
            <Link to="/courses">Courses</Link>
          </li>
          <li>
            <Link to="/contact">Contact</Link>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navigation;