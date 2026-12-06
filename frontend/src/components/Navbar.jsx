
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
          <a href="/#platforms">Platforms</a>
        </li>

        <li>
          <a href="/#facilities">Facilities</a>
        </li>

        <li>
          <a href="/#routes">Routes</a>
        </li>

        <li>
          <a href="/#about">About</a>
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;
