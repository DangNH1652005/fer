import { Link } from "react-router-dom"

export const Menu = () => {
  return (
    <div className="row">
      <div className="col menu">
        <ul>
          <li>
            <Link to='/home'>Home</Link>
          </li>
          <li>
            <Link to='/about'>AboutUs</Link>
          </li>
          <li>
            <Link to='/contact'>Contact</Link>
          </li>
        </ul>
      </div>
    </div>
  )
}

