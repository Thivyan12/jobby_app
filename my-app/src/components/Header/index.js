import {Link, useNavigate} from 'react-router-dom'
import {MdHome} from 'react-icons/md'
import {HiOutlineLogout} from 'react-icons/hi'
import {BsFillBriefcaseFill} from 'react-icons/bs'
import Cookies from 'js-cookie'

import './index.css'

const Header = () => {
  const navigate = useNavigate()

  const onClickLogout = () => {
    Cookies.remove('jwt_token')
    navigate('/login', { replace: true }) // equivalent to history.replace()
  }

  return (
    <nav className="nav-header">
      <div className="nav-content">
        <div className="nav-bar-mobile-logo-container">
          <Link to="/">
            <img
              className="website-logo"
              src="https://assets.ccbp.in/frontend/react-js/logo-img.png"
              alt="website logo"
            />
          </Link>
          <Link to="/" className="nav-link">
            <button type="button" className="nav-mobile-btn">
              <MdHome color="#ffffff" size={30} />
            </button>
          </Link>
          <Link to="/jobs" className="nav-link">
            <button type="button" className="nav-mobile-btn">
              <BsFillBriefcaseFill color="#ffffff" size={25} />
            </button>
          </Link>
          <button
            type="button"
            className="nav-mobile-btn"
            onClick={onClickLogout}
          >
            <HiOutlineLogout color="#ffffff" size={30} />
          </button>
        </div>

        <div className="nav-bar-large-container">
          <Link to="/">
            <img
              className="website-logo"
              src="https://assets.ccbp.in/frontend/react-js/logo-img.png"
              alt="website logo"
            />
          </Link>
          <ul className="nav-menu">
            <li className="nav-menu-item">
              <Link to="/" className="nav-link">
                Home
              </Link>
            </li>

            <li className="nav-menu-item">
              <Link to="/jobs" className="nav-link">
                Jobs
              </Link>
            </li>
          </ul>
          <ul className="button-ul">
            <li>
              <button
                type="button"
                className="logout-desktop-btn"
                onClick={onClickLogout}
              >
                Logout
              </button>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  )
}

export default Header




{/*import {Link, withRouter} from 'react-router-dom'
import {MdHome} from 'react-icons/md'
import {HiOutlineLogout} from 'react-icons/hi'
import {BsFillBriefcaseFill} from 'react-icons/bs'
import Cookies from 'js-cookie'

import './index.css'

const Header = props => {
  const onClickLogout = () => {
    const {history} = props
    Cookies.remove('jwt_token')
    history.replace('/login')
  }

  return (
    <nav className="nav-header">
      <div className="nav-content">
        <div className="nav-bar-mobile-logo-container">
          <Link to="/">
            <img
              className="website-logo"
              src="https://assets.ccbp.in/frontend/react-js/logo-img.png"
              alt="website logo"
            />
          </Link>
          <Link to="/" className="nav-link">
            <button type="button" className="nav-mobile-btn">
              <MdHome color="#ffffff" size={30} />
            </button>
          </Link>
          <Link to="/jobs" className="nav-link">
            <button type="button" className="nav-mobile-btn">
              <BsFillBriefcaseFill color="#ffffff" size={25} />
            </button>
          </Link>
          <button
            type="button"
            className="nav-mobile-btn"
            onClick={onClickLogout}
          >
            <HiOutlineLogout color="#ffffff" size={30} />
          </button>
        </div>

        <div className="nav-bar-large-container">
          <Link to="/">
            <img
              className="website-logo"
              src="https://assets.ccbp.in/frontend/react-js/logo-img.png"
              alt="website logo"
            />
          </Link>
          <ul className="nav-menu">
            <li className="nav-menu-item">
              <Link to="/" className="nav-link">
                Home
              </Link>
            </li>

            <li className="nav-menu-item">
              <Link to="/jobs" className="nav-link">
                Jobs
              </Link>
            </li>
          </ul>
          <ul className="button-ul">
            <li>
              <button
                type="button"
                className="logout-desktop-btn"
                onClick={onClickLogout}
              >
                Logout
              </button>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  )
}

export default withRouter(Header) */}
