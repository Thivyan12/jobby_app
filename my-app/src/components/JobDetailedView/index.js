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
    {/*const jwtToken = Cookies.get('jwt_token') */}
    const jwtToken = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VybmFtZSI6InJhaHVsIiwicm9sZSI6IlBSSU1FX1VTRVIiLCJpYXQiOjE2MjMwNjU1MzJ9.D13s5wN3Oh59aa_qtXMo3Ec4wojOx0EZh8Xr5C5sRkU"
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