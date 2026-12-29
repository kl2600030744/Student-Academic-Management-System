function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-primary">
      <div className="container">
        <a className="navbar-brand" href="#">
          My React App
        </a>

        <div className="navbar-nav ms-auto flex-row gap-3">
          <a className="nav-link active" href="#">Home</a>
          <a className="nav-link" href="#">About</a>
          <a className="nav-link" href="#">Contact</a>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;