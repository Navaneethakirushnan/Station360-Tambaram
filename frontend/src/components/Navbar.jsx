
import './Navbar.css';
import { Link } from 'react-router-dom';

function Navbar() {
  return (
    <nav>
      <div className="logo">
        <Link to="/">Station360</Link>
      </div>

      <ul>
        <li>
          <Link to="/">Home</Link>
        </li>

        <li>
          <Link to="/trains">Trains</Link>
        </li>

        <li>
          <Link to="/platforms">Platforms</Link>
        </li>

        <li>
          <Link to="/facilities">Facilities</Link>
        </li>

        <li>
          <Link to="/routes">Routes</Link>
        </li>

        <li>
          <Link to="/announcements">Announcements</Link>
        </li>

        <li>
          <Link to="/nearby-services">Nearby Services</Link>
        </li>

        <li>
          <Link to="/emergency">Emergency</Link>
        </li>

        <li>
          <Link to="/about">About</Link>
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;
