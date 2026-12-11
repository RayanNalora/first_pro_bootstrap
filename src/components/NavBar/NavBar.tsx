import "./NavBar.css"

function NavBar() {
  return (
    <nav className="navbar navbar-expand-lg bg-light-subtle">
    <div className="container-fluid" style={{}}>
      <a className="navbar-brand" href="#" style={{color:"orange"}}>Navbar</a>
      <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
        <span className="navbar-toggler-icon"></span>
      </button>
      <div className="collapse navbar-collapse flex" id="navbarSupportedContent" >
        <ul className="navbar-nav mx-auto mb-2 mb-lg-0 gap">
          <li className="nav-item">
            <a className="nav-link active" aria-current="page" href="#">Shop</a>
          </li>
          <li className="nav-item">
            <a className="nav-link" href="#">Categories</a>
          </li>
          <li className="nav-item dropdown">
          <a className="nav-link" href="#">Deals</a>
          </li>
          <li className="nav-item">
            <a className="nav-link ">About</a>
          </li>
        </ul>
        <form className="d-flex" role="search">
          <button className="btn" type="submit">
          <img width="30" height="30" src="https://img.icons8.com/ios-glyphs/30/search--v1.png" alt="search--v1"/>
          </button>
          <button  className="btn " type="submit">
          <img width="30" height="30" src="https://img.icons8.com/ios-glyphs/30/hearts.png" alt="hearts"/>
          </button>
        </form>
      </div>
    </div>
  </nav>
  )
}

export default NavBar