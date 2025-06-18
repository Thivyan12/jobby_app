import './index.css'

const PageNotFound = () => (
  <div className="page-not-found-container">
    <img
      src="https://assets.ccbp.in/frontend/react-js/jobby-app-not-found-img.png"
      alt="not found"
      className="not-found-image"
      role="img"
    />
    <h1 className="page-not-found" role="heading">
      Page Not Found
    </h1>
    <p className="page-not-found-description">
      We are sorry, the page you requested could not be found
    </p>
  </div>
)

export default PageNotFound
