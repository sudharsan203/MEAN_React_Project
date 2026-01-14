import { Link } from 'react-router-dom';
import './Pages.css';

const Home = () => {
  return (
    <div className="page home-page">
      <h1>Welcome to My React App</h1>
      <p>This is a React application with routing enabled using React Router v6.</p>
      
      <div className="features">
        <h2>Features</h2>
        <ul>
          <li>Client-side routing with React Router</li>
          <li>Nested routes with Layout component</li>
          <li>Navigation with active link highlighting</li>
          <li>REST API integration demo</li>
        </ul>
      </div>
      
      <div className="quick-links">
        <h2>Quick Links</h2>
        <div className="link-cards">
          <Link to="/about" className="link-card">
            <h3>About Us</h3>
            <p>Learn more about this project</p>
          </Link>
            <Link to="/mobilelist" className="link-card">
            <h3>Mobilelist API Demo</h3>
            <p>Check out the REST API integration</p>
          </Link>
          <Link to="/contact" className="link-card">
            <h3>Contact</h3>
            <p>Get in touch with us</p>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Home;
