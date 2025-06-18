import {Link} from 'react-router-dom'
import {FaStar} from 'react-icons/fa'
import {MdLocationOn} from 'react-icons/md'
import {BsFillBriefcaseFill} from 'react-icons/bs'
import './index.css'

const JobItemCard = props => {
  const {jobDetails} = props
  const {
    id,
    companyLogoUrl,
    employmentType,
    jobDescription,
    location,
    packagePerAnnum,
    rating,
    title,
  } = jobDetails
  return (
    <Link to={`/jobs/${id}`} className="nav-link">
      <li className="job-list-container">
        <div className="job-profile-card-detail">
          <img
            src={companyLogoUrl}
            alt="company logo"
            className="job-company-logo"
          />
          <div>
            <h1 className="job-title">{title}</h1>
            <div className="job-rating-card">
              <FaStar className="rating-job-star" />
              <p className="job-rating">{rating}</p>
            </div>
          </div>
        </div>
        <div className="about-job-profile">
          <div className="about-job-profile-card">
            <div className="about-job">
              <MdLocationOn className="job-location-logo" />
              <p className="job-location">{location}</p>
            </div>
            <div className="about-job">
              <BsFillBriefcaseFill className="job-employment-type-logo" />
              <p className="job-employment-type">{employmentType}</p>
            </div>
          </div>
          <p className="job-package">{packagePerAnnum}</p>
        </div>
        <hr className="job-profile-line" />
        <div>
          <h1 role="heading" className="description-title">
            Description
          </h1>
          <p className="job-description">{jobDescription}</p>
        </div>
      </li>
    </Link>
  )
}

export default JobItemCard
