import { Link } from "react-router-dom"

const Header = () => {
  return (
    <div className="row">
      <div className="col col-md-10">
        Logo + Slogan + Banner
      </div>
      <div className="col col-md-2 menu">
        <ul>
          <li>
            <Link to={'/signup'}>SignUp</Link>
          </li>
          <li>
            <Link to={'/signin'}>SignIn</Link>
          </li>
        </ul>
      </div>
    </div>
  )
}

export default Header
