import {Component} from 'react'
import Cookies from 'js-cookie'
import {ThreeDots} from 'react-loader-spinner'
import {FaStar} from 'react-icons/fa'
import {MdLocationOn} from 'react-icons/md'
import {BsFillBriefcaseFill, BsBoxArrowUpRight} from 'react-icons/bs'
import Header from '../Header'
import './index.css'

const jobviewState = {
  success: 'SUCCESS',
  failure: 'FAILURE',
  inProgress: 'LOADING',
}

class JobDetailedView extends Component {
  state = {
    jobInfo: [],
    jobSkills: [],
    lifeAtCompany: [],
    similarJobs: [],
    currentState: jobviewState.inProgress,
  }

  componentDidMount() {
    this.getJobInfo()
  }

  getJobInfo = async () => {
    const jwtToken = Cookies.get('jwt_token')
    const {params} = this.props
    const {id} = params
    const url = `https://apis.ccbp.in/jobs/${id}`
    const options = {
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
      method: 'GET',
    }

    const response = await fetch(url, options)
    const data = await response.json()

    if (response.ok) {
      const updatedJobInfo = {
        companyLogoUrl: data.job_details.company_logo_url,
        companyWebsiteUrl: data.job_details.company_website_url,
        employmentType: data.job_details.employment_type,
        jobDescription: data.job_details.job_description,
        location: data.job_details.location,
        packagePerAnnum: data.job_details.package_per_annum,
        rating: data.job_details.rating,
        title: data.job_details.title,
      }

      const atCompany = {
        description: data.job_details.life_at_company.description,
        imageUrl: data.job_details.life_at_company.image_url,
      }

      const updatedJobSkills = data.job_details.skills.map(eachItem => ({
        name: eachItem.name,
        imageUrl: eachItem.image_url,
      }))

      const updateSimilarJobs = data.similar_jobs.map(eachItem => ({
        id: eachItem.id,
        companyLogoUrl: eachItem.company_logo_url,
        employmentType: eachItem.employment_type,
        jobDescription: eachItem.job_description,
        location: eachItem.location,
        rating: eachItem.rating,
        title: eachItem.title,
      }))

      this.setState({
        jobInfo: updatedJobInfo,
        jobSkills: updatedJobSkills,
        lifeAtCompany: atCompany,
        similarJobs: updateSimilarJobs,
        currentState: jobviewState.success,
      })
    } else {
      this.setState({currentState: jobviewState.failure})
    }
  }

  renderSkillsSection = () => {
    const {jobSkills} = this.state
    return (
      <ul className="job-detailed-skills-container">
        {jobSkills.map(eachSkill => (
          <li key={eachSkill.name} className="job-detailed-skills-list">
            <img
              src={eachSkill.imageUrl}
              className="skills-logo"
              alt={eachSkill.name}
            />
            <p className="skills-name">{eachSkill.name}</p>
          </li>
        ))}
      </ul>
    )
  }

  renderLifeAtCompany = () => {
    const {lifeAtCompany} = this.state
    return (
      <div className="life-at-company-card">
        <p className="at-company-description">{lifeAtCompany.description}</p>
        <img
          src={lifeAtCompany.imageUrl}
          className="life-at-company-logo"
          alt="life at company"
        />
      </div>
    )
  }

  renderSuccessView = () => {
    const {jobInfo, similarJobs} = this.state
    return (
      <>
        <div className="job-detailed-container">
          <div className="job-detailed-card-detail">
            <img
              src={jobInfo.companyLogoUrl}
              className="job-detailed-company-logo"
              alt="job details company logo"
            />
            <div>
              <h1 className="job-detailed-title">{jobInfo.title}</h1>
              <div className="job-detailed-rating-card">
                <FaStar className="rating-detailed-job-star" />
                <p className="job-detailed-rating">{jobInfo.rating}</p>
              </div>
            </div>
          </div>
          <div className="about-detailed-job-profile">
            <div className="about-detailed-job-profile-card">
              <div className="about-detailed-job">
                <MdLocationOn className="job-detailed-location-logo" />
                <p className="job-detailed-location">{jobInfo.location}</p>
              </div>
              <div className="about-detailed-job">
                <BsFillBriefcaseFill className="job--detailed-employment-type-logo" />
                <p className="job-detailed-employment-type">{jobInfo.employmentType}</p>
              </div>
            </div>
            <p className="job-detailed-package">{jobInfo.packagePerAnnum}</p>
          </div>
          <hr className="job-detailed-profile-line" />
          <div>
            <div className="visit-container">
              <h1 className="description-detailed-title">Description</h1>
              <div className="visit-box">
                <a
                  href={jobInfo.companyWebsiteUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="visit"
                >
                  Visit
                </a>
                <BsBoxArrowUpRight className="box-arrow" />
              </div>
            </div>
            <p className="job-detailed-description">{jobInfo.jobDescription}</p>
          </div>
          <div>
            <h1 className="job-detailed-skills">Skills</h1>
            {this.renderSkillsSection()}
          </div>
          <div>
            <h1 className="job-detailed-at-company">Life at Company</h1>
            {this.renderLifeAtCompany()}
          </div>
        </div>
        <div className="detailed-similar-job-conatiner">
          <h1 className="job-detailed-similar-jobs">Similar Jobs</h1>
          <ul className="similar-job-lsit-container">
            {similarJobs.map(each => (
              <li key={each.id} className="job-similar-list-container">
                <div className="job-similar-card-detail">
                  <img
                    src={each.companyLogoUrl}
                    className="job-similar-company-logo"
                    alt="similar job company logo"
                  />
                  <div>
                    <h1 className="job-similar-title">{each.title}</h1>
                    <div className="job-similar-rating-card">
                      <FaStar className="rating-similar-job-star" />
                      <p className="job-similar-rating">{each.rating}</p>
                    </div>
                  </div>
                </div>
                <div>
                  <h1 className="description-similar-title">Description</h1>
                  <p className="job-similar-description">{each.jobDescription}</p>
                </div>
                <div className="about-similar-job-profile">
                  <div className="about-similar-job">
                    <MdLocationOn className="job-similar-location-logo" />
                    <p className="job-similar-location">{each.location}</p>
                  </div>
                  <div className="about-similar-job">
                    <BsFillBriefcaseFill className="job-similar-employment-type-logo" />
                    <p className="job-similar-employment-type">{each.employmentType}</p>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </>
    )
  }

  renderFailureView = () => (
    <div className="failure-view-container">
      <img
        src="https://assets.ccbp.in/frontend/react-js/failure-img.png"
        alt="failure view"
        className="detail-failure-view"
      />
      <h1 className="failure-view-wrong">Oops! Something Went Wrong</h1>
      <p className="failure-view-description">
        We cannot seem to find the page you are looking for.
      </p>
      <button
        type="button"
        className="retry-btn"
        onClick={this.getJobInfo}
      >
        Retry
      </button>
    </div>
  )

  renderLoadingView = () => (
    <div className="loader-container" data-testid="loader">
      <ThreeDots height="40" width="40" color="#ffffff" />
    </div>
  )

  renderJobDetails = () => {
    const {currentState} = this.state
    switch (currentState) {
      case jobviewState.success:
        return this.renderSuccessView()
      case jobviewState.failure:
        return this.renderFailureView()
      case jobviewState.inProgress:
        return this.renderLoadingView()
      default:
        return null
    }
  }

  render() {
    return (
      <div className="job-detailed-view-conatiner">
        <Header />
        {this.renderJobDetails()}
      </div>
    )
  }
}

export default JobDetailedView








{/*import {Component} from 'react'
import Cookies from 'js-cookie'
import {ThreeDots} from 'react-loader-spinner'
import {FaStar} from 'react-icons/fa'
import {MdLocationOn} from 'react-icons/md'
import {BsFillBriefcaseFill, BsBoxArrowUpRight} from 'react-icons/bs'
import Header from '../Header'
import './index.css'

const jobviewState = {
  success: 'SUCCESS',
  failure: 'FAILURE',
  inProgress: 'LOADING',
}

class JobDetailedView extends Component {
  state = {
    jobInfo: [],
    jobSkills: [],
    lifeAtCompany: [],
    similarJobs: [],
    currentState: jobviewState.inProgress,
  }

  componentDidMount() {
    this.getJobInfo()
  }

  getJobInfo = async () => {
    const jwtToken = Cookies.get('jwt_token')
    const {params} = this.props
    const {id} = params

    const url = `https://apis.ccbp.in/jobs/${id}`
    const options = {
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
      method: 'GET',
    }

    const response = await fetch(url, options)
    const data = await response.json()

    if (response.ok) {
      const updatedJobInfo = {
        companyLogoUrl: data.job_details.company_logo_url,
        companyWebsiteUrl: data.job_details.company_website_url,
        employmentType: data.job_details.employment_type,
        jobDescription: data.job_details.job_description,
        location: data.job_details.location,
        packagePerAnnum: data.job_details.package_per_annum,
        rating: data.job_details.rating,
        title: data.job_details.title,
      }

      const atCompany = {
        description: data.job_details.life_at_company.description,
        imageUrl: data.job_details.life_at_company.image_url,
      }

      const updatedJobSkills = data.job_details.skills.map(eachItem => ({
        name: eachItem.name,
        imageUrl: eachItem.image_url,
      }))

      const updateSimilarJobs = data.similar_jobs.map(eachItem => ({
        id: eachItem.id,
        companyLogoUrl: eachItem.company_logo_url,
        employmentType: eachItem.employment_type,
        jobDescription: eachItem.job_description,
        location: eachItem.location,
        rating: eachItem.rating,
        title: eachItem.title,
      }))

      this.setState({
        jobInfo: updatedJobInfo,
        jobSkills: updatedJobSkills,
        lifeAtCompany: atCompany,
        similarJobs: updateSimilarJobs,
        currentState: jobviewState.success,
      })
    } else {
      this.setState({
        currentState: jobviewState.failure,
      })
    }
  }

  renderSkillsSection = () => {
    const {jobSkills} = this.state
    return (
      <ul className="skills-container">
        {jobSkills.map(eachSkill => (
          <li key={eachSkill.name} className="skill-card">
            <img
              src={eachSkill.imageUrl}
              className="skill-logo"
              alt={eachSkill.name}
            />
            <p className="skill-name">{eachSkill.name}</p>
          </li>
        ))}
      </ul>
    )
  }

  renderLifeAtCompany = () => {
    const {lifeAtCompany} = this.state
    return (
      <div className="life-container">
        <div className="life-text-container">
          <h1 className="description">{lifeAtCompany.description}</h1>
        </div>
        <img
          src={lifeAtCompany.imageUrl}
          className="life-image"
          alt="life at company"
        />
      </div>
    )
  }

  renderSuccessView = () => {
    const {jobInfo, similarJobs} = this.state
    return (
      <div className="job-detail-container">
        <div className="job-info-container">
          <div className="company-container">
            <img
              src={jobInfo.companyLogoUrl}
              className="company-logo"
              alt="job details company logo"
            />
            <div className="title-rating-container">
              <h1 className="title">{jobInfo.title}</h1>
              <div className="rating-container">
                <FaStar className="star" />
                <p className="rating">{jobInfo.rating}</p>
              </div>
            </div>
          </div>
          <div className="location-package-container">
            <div className="location-jobtype-container">
              <div className="location-container">
                <MdLocationOn className="icon" />
                <p className="location">{jobInfo.location}</p>
              </div>
              <div className="location-container">
                <BsFillBriefcaseFill className="icon" />
                <p className="location">{jobInfo.employmentType}</p>
              </div>
            </div>
            <p className="package">{jobInfo.packagePerAnnum}</p>
          </div>
          <hr className="separator" />
          <div className="description-visit-container">
            <h1 className="description">Description</h1>
            <a
              href={jobInfo.companyWebsiteUrl}
              target="_blank"
              rel="noreferrer"
              className="visit"
            >
              Visit <BsBoxArrowUpRight className="visit-icon" />
            </a>
          </div>
          <p className="job-description">{jobInfo.jobDescription}</p>
          <h1 className="description">Skills</h1>
          {this.renderSkillsSection()}
          <h1 className="description">Life at Company</h1>
          {this.renderLifeAtCompany()}
        </div>
        <h1 className="description">Similar Jobs</h1>
        <ul className="similar-jobs-list">
          {similarJobs.map(each => (
            <li key={each.id} className="similar-job-card">
              <div className="company-container">
                <img
                  src={each.companyLogoUrl}
                  className="company-logo"
                  alt="similar job company logo"
                />
                <div className="title-rating-container">
                  <h1 className="title">{each.title}</h1>
                  <div className="rating-container">
                    <FaStar className="star" />
                    <p className="rating">{each.rating}</p>
                  </div>
                </div>
              </div>
              <div className="location-jobtype-container">
                <div className="location-container">
                  <MdLocationOn className="icon" />
                  <p className="location">{each.location}</p>
                </div>
                <div className="location-container">
                  <BsFillBriefcaseFill className="icon" />
                  <p className="location">{each.employmentType}</p>
                </div>
              </div>
              <h1 className="description">Description</h1>
              <p className="job-description">{each.jobDescription}</p>
            </li>
          ))}
        </ul>
      </div>
    )
  }

  renderFailureView = () => (
    <div className="job-details-error-container">
      <img
        src="https://assets.ccbp.in/frontend/react-js/failure-img.png"
        alt="failure view"
        className="job-details-error-img"
      />
      <h1 className="job-details-error-heading">Oops! Something Went Wrong</h1>
      <p className="job-details-error-msg">
        We cannot seem to find the page you are looking for.
      </p>
      <button
        type="button"
        className="job-details-error-button"
        onClick={this.getJobInfo}
      >
        Retry
      </button>
    </div>
  )

  renderLoadingView = () => (
    <div className="loader-container" data-testid="loader">
      <ThreeDots height="80" width="80" color="#ffffff" ariaLabel="loading" />
    </div>
  )

  renderJobDetails = () => {
    const {currentState} = this.state
    switch (currentState) {
      case jobviewState.success:
        return this.renderSuccessView()
      case jobviewState.failure:
        return this.renderFailureView()
      case jobviewState.inProgress:
        return this.renderLoadingView()
      default:
        return null
    }
  }

  render() {
    return (
      <div className="job-details-bg">
        <Header />
        {this.renderJobDetails()}
      </div>
    )
  }
}

export default JobDetailedView */}


