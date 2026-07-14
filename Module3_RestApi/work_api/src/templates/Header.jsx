import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom"

const Header = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [account, setAccount] = useState(null);

  useEffect(() => {
    const storedAccount = localStorage.getItem('account');
    if (storedAccount) {
      try {
        setAccount(JSON.parse(storedAccount));
      } catch (error) {
        console.error("Invalid account data in localStorage", error);
        setAccount(null);
      }
    } else {
      setAccount(null);
    }
  }, [location.pathname])

  const handleSignOut = () => {
    localStorage.removeItem("account");
    setAccount(null);
    navigate('/home');
  };

  const displayName = account?.uName || account?.fullname || account?.name || account?.email || "User";

  return (
    <div className="row">
      <div className="col col-md-10">
        Logo + Slogan + Banner
      </div>

      {
        account != null
          ? <div className="col col-md-2 menu">
            <ul>
              <li>
                Welcome: {displayName}
              </li>
              <li>
                <a href="#" onClick={() => handleSignOut()}>SignOut</a>
              </li>
            </ul>
          </div>
          : <div className="col col-md-2 menu">
            <ul>
              <li>
                <Link to={"/signup"}>SignUp</Link>
              </li>
              <li>
                <Link to={"/login"}>Login</Link>
              </li>
            </ul>
          </div>
      }
    </div>
  )
}

export default Header
