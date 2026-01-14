import './Pages.css';

const About = () => {
  return (
    <div className="page about-page">
      <h1>About Us</h1>
      <p>This is a sample React application demonstrating routing capabilities.</p>
      
      <section className="about-section">
        <h2>Our Mission</h2>
        <p>
          To create clean, maintainable, and scalable React applications 
          using modern best practices and industry-standard tools.
        </p>
      </section>
      
      <section className="about-section">
        <h2>Technologies Used</h2>
        <ul>
          <li>React 19</li>
          <li>React Router v6</li>
          <li>Axios for API calls</li>
          <li>CSS for styling</li>
        </ul>
      </section>
    </div>
  );
};

export default About;
