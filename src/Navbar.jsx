import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <>

<style>

{
`
#topname
{
color:#FFD700
}
#category
{
color:#FFD700;
}
#category:hover
{
  font-size: 20px;
  box-shadow: 1px 1px 1px 1px #FFD700 ;
        }
#inputhover:hover
{
box-shadow: 2px 2px 2px 2px #FFD700 ;
}
.nav-item:hover
{
  padding-left: 10px;
  
}

`
}
</style>




 <nav className="navbar navbar-dark bg-dark ">
  <div className="container-fluid">
    <Link className="navbar-brand" to={"/"}>SHARMA FOOD</Link>
    <button className="navbar-toggler" type="button" data-bs-toggle="offcanvas" data-bs-target="#offcanvasDarkNavbar" aria-controls="offcanvasDarkNavbar" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon"></span>
    </button>
    <div className="offcanvas offcanvas-end text-bg-dark" tabIndex="-1" id="offcanvasDarkNavbar" aria-labelledby="offcanvasDarkNavbarLabel">
      <div className="offcanvas-header">
        <h5 className="offcanvas-title" id="offcanvasDarkNavbarLabel" id="topname">MENUS</h5>
        <button type="button" className="btn-close btn-close-white" data-bs-dismiss="offcanvas" aria-label="Close"></button>
      </div>
      <div className="offcanvas-body">
        <ul className="navbar-nav justify-content-end flex-grow-1 pe-3">
          <li className="nav-item  mt-4">
            <Link className="nav-link  active" to={'/burger'}     id="category">BURGER CATEGORYS</Link>
          </li>

          <li className="nav-item  mt-4">
            <Link className="nav-link  active" to={"/momos"}     id="category">MOMOS CATEGORYS</Link>
          </li>
          <li className="nav-item  mt-4 ">
            <Link className="nav-link  active" to={"/pasta"}     id="category">PASTA CATEGORYS</Link>
          </li>
          <li className="nav-item  mt-4">
            <Link className="nav-link  active" to={"/pizza"}     id="category">PIZZA CATEGORYS</Link>
          </li>
          <li className="nav-item  mt-4">
            <Link className="nav-link  active" to={"/samosa"}     id="category">SAMOSA CATEGORYS</Link>
          </li>
          <li className="nav-item  mt-4">
            <Link className="nav-link  active" to={"/tikki"}     id="category">TIKKI CATEGORYS</Link>
          </li>
          <li className="nav-item  mt-4">
            <Link className="nav-link  active" to={"/dosa"}     id="category">DOSA CATEGORYS</Link>
          </li>
        </ul>
        <form className="d-flex mt-3" role="search"  >
          <input className="form-control me-2" type="search" placeholder="SEARCH HERE YOUR CATERORY" aria-label="Search" id="inputhover"/>
           <button className="btn btn-warning" type="submit">SEARCH</button>
              </form>
      </div>
    </div>
  </div>
</nav>
    </>
  )
}
