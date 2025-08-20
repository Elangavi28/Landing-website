import "./Navbar.css";

function Navbar() {
  return (
    <div className="nav">
      <div className="navlogo">
        EV-cars
      </div>
      <ul className="menu">
        <li>Home</li>
        <li>Explore</li>
        <li>About</li>
        <li className="nav-contact">Contact</li>
      </ul >
    </div>
  );
}

export default Navbar;
