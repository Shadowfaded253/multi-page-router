import { NavLink } from "react-router-dom";

function Navbar() {

  return (

    <nav className="navbar">

      <h2>React Router App</h2>

      <div className="nav-links">

        <NavLink to="/">Home</NavLink>

        <NavLink to="/about">About</NavLink>

        <NavLink to="/users">Users</NavLink>

      </div>

    </nav>

  );
}

export default Navbar;