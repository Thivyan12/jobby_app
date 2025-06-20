import {Component} from 'react'
import {ThreeDots} from 'react-loader-spinner'
import Cookies from 'js-cookie'
import {BsSearch} from 'react-icons/bs'
import Header from '../Header'
import JobsDetails from '../JobsDetails'
import './index.css'

const employmentTypesList = [
  {
    label: 'Full Time',
    employmentTypeId: 'FULLTIME',
  },
  {
    label: 'Part Time',
    employmentTypeId: 'PARTTIME',
  },
  {
    label: 'Freelance',
    employmentTypeId: 'FREELANCE',
  },
  {
    label: 'Internship',
    employmentTypeId: 'INTERNSHIP',
  },
]

const salaryRangesList = [
  {
    salaryRangeId: '1000000',
    label: '10 LPA and above',
  },
  {
    salaryRangeId: '2000000',
    label: '20 LPA and above',
  },
  {
    salaryRangeId: '3000000',
    label: '30 LPA and above',
  },
  {
    salaryRangeId: '4000000',
    label: '40 LPA and above',
  },
]

const jobDetailView = {
  success: 'SUCCESS',
  failure: 'FAILURE',
  inProgress: 'LOADING',
  failureView: 'NODATA',
}

const profileView = {
  success: 'SUCCESS',
  failure: 'FAILURE',
  inProgress: 'LOADING',
}

class Jobs extends Component {
  state = {
    profileDetails: {},
    profileViewState: profileView.inProgress,
    jobDetailViewState: jobDetailView.inProgress,
    jobDetails: [],
    typeOfEmployeement: [],
    salaryRange: '',
    jobSearch: '',
  }

  componentDidMount() {
    this.getProfileDetails()
    this.getJobDetails()
  }

  getProfileDetails = async () => {
    {/*const jwtToken = Cookies.get('jwt_token')*/}
    const jwtToken = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VybmFtZSI6InJhaHVsIiwicm9sZSI6IlBSSU1FX1VTRVIiLCJpYXQiOjE2MjMwNjU1MzJ9.D13s5wN3Oh59aa_qtXMo3Ec4wojOx0EZh8Xr5C5sRkU"
    const url = 'https://apis.ccbp.in/profile'
    const options = {
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
      method: 'GET',
    }

    const response = await fetch(url, options)
    const data = await response.json()
    console.log('data.profile_details', data)

    if (response.ok) {
      const updatedProfileDetails = {
        name: data.profile_details.name,
        profileImageUrl: data.profile_details.profile_image_url,
        shortBio: data.profile_details.short_bio,
      }

      console.log(updatedProfileDetails)

      this.setState({
        profileViewState: profileView.success,
        profileDetails: updatedProfileDetails,
      })
    }
  }

  getJobDetails = async () => {
    const {typeOfEmployeement, salaryRange, jobSearch} = this.state
    const employeement = typeOfEmployeement.join()
    {/*const jwtToken = Cookies.get('jwt_token') */}
    const jwtToken = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VybmFtZSI6InJhaHVsIiwicm9sZSI6IlBSSU1FX1VTRVIiLCJpYXQiOjE2MjMwNjU1MzJ9.D13s5wN3Oh59aa_qtXMo3Ec4wojOx0EZh8Xr5C5sRkU"
    const url = `https://apis.ccbp.in/jobs?employment_type=${employeement}&minimum_package=${salaryRange}&search=${jobSearch}`
    const options = {
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
      method: 'GET',
    }

    const response = await fetch(url, options)
    const data = await response.json()
    console.log(data)
    if (response.ok) {
      if (data.total !== 0) {
        const updatedJobDetails = data.jobs.map(eachItem => ({
          id: eachItem.id,
          companyLogoUrl: eachItem.company_logo_url,
          employmentType: eachItem.employment_type,
          jobDescription: eachItem.job_description,
          location: eachItem.location,
          packagePerAnnum: eachItem.package_per_annum,
          rating: eachItem.rating,
          title: eachItem.title,
        }))
        this.setState({
          jobDetailViewState: jobDetailView.success,
          jobDetails: updatedJobDetails,
        })
      } else {
        this.setState({
          jobDetailViewState: jobDetailView.failure,
        })
      }
    } else {
      this.setState({
        jobDetailViewState: jobDetailView.failureView,
      })
    }
  }

  renderLoaderView = () => (
    <div className="loader-container" data-testid="loader">
      <ThreeDots height="40" width="40" color="#ffffff" visible={true} />
    </div>
  )

  renderProfileView = () => {
    const {profileDetails} = this.state
    const {name, profileImageUrl, shortBio} = profileDetails
    return (
      <div className="job-profile-card">
        <img src={profileImageUrl} alt="profile" className="profile-image" />
        <h1 className="profile-name">{name}</h1>
        <p className="short-bio">{shortBio}</p>
      </div>
    )
  }

  renderProfileFailureView = () => (
    <button
      type="button"
      className="retry-btn"
      onClick={this.getProfileDetails}
      role="button"
    >
      Retry
    </button>
  )

  renderProfileDetailView = () => {
    const {profileViewState} = this.state
    switch (profileViewState) {
      case profileView.failure:
        return this.renderProfileFailureView()
      case profileView.success:
        return this.renderProfileView()
      case profileView.inProgress:
        return this.renderLoaderView()
      default:
        return this.renderLoaderView()
    }
  }

  getTypeOfEmployeement = props => {
    const {employmentTypeId, label} = props
    const handleEvent = event => {
      const {typeOfEmployeement} = this.state
      const userChoice = event.target.value
      const updatedChoices = [...typeOfEmployeement]
      if (updatedChoices.includes(userChoice)) {
        updatedChoices.pop(userChoice)
      } else {
        updatedChoices.push(userChoice)
      }

      console.log(updatedChoices)
      this.setState(
        {
          typeOfEmployeement: updatedChoices,
        },
        this.getJobDetails,
      )
    }
    return (
      <li className="employeement-list" key={employmentTypeId}>
        <input
          type="checkbox"
          value={employmentTypeId}
          className="employeement-check-box"
          onChange={handleEvent}
          id={employmentTypeId}
        />
        <label className="employeement-label" htmlFor={employmentTypeId}>
          {label}
        </label>
      </li>
    )
  }

  renderTypeOfEmployeement = () => (
    <div>
      <h1 role="heading" className="type-of-employeement">
        Type Of Employeement
      </h1>
      <ul className="profile-employeement-list">
        {employmentTypesList.map(eachItem =>
          this.getTypeOfEmployeement(eachItem),
        )}
      </ul>
    </div>
  )

  getSalaryRange = props => {
    const {salaryRangeId, label} = props
    const handleEvent = event => {
      this.setState(
        {
          salaryRange: event.target.value,
        },
        this.getJobDetails,
      )
    }
    return (
      <li className="employeement-list">
        <input
          type="radio"
          name="salary"
          value={salaryRangeId}
          id={salaryRangeId}
          className="employeement-check-box"
          onChange={handleEvent}
        />
        <label className="employeement-label" htmlFor={salaryRangeId}>
          {label}
        </label>
      </li>
    )
  }

  renderSalaryRange = () => (
    <div>
      <h1 className="type-of-employeement">Salary Range</h1>
      <ul className="profile-employeement-list">
        {salaryRangesList.map(eachItem => this.getSalaryRange(eachItem))}
      </ul>
    </div>
  )

  renderNoJob = () => (
    <div className="no-job-view">
      <img
        src="https://assets.ccbp.in/frontend/react-js/no-jobs-img.png"
        alt="no jobs"
        className="no-job"
        role="img"
      />
      <h1 role="heading" className="no-job-found">
        No Jobs Found
      </h1>
      <p className="no-job-description">
        We could not find any jobs. Try another filter.
      </p>
    </div>
  )

  renderFailureView = () => (
    <div className="no-job-view">
      <img
        src="https://assets.ccbp.in/frontend/react-js/no-jobs-img.png"
        alt="no jobs"
        className="no-job"
        role="img"
      />
      <h1 className="no-job-found" role="heading">
        Oops! Something Went Wrong
      </h1>
      <p className="no-job-description">
        We cannot seem to find the page you are looking for.
      </p>
      <button
        type="button"
        className="retry-btn"
        onClick={this.getJobDetails}
        role="button"
      >
        Retry
      </button>
    </div>
  )

  renderJobDetails = () => {
    const {jobDetails} = this.state
    const {jobDetailViewState} = this.state
    switch (jobDetailViewState) {
      case jobDetailView.failureView:
        return this.renderFailureView()
      case jobDetailView.inProgress:
        return this.renderLoaderView()
      case jobDetailView.success:
        return (
          <JobsDetails
            details={jobDetails}
            searchFunc={this.updateSearchInput}
          />
        )
      case jobDetailView.failure:
        return this.renderNoJob()
      default:
        return this.renderLoaderView()
    }
  }

  updateSearchInput = event => {
    this.setState({
      jobSearch: event.target.value,
    })
  }

  render() {
    const {jobSearch} = this.state
    return (
      <>
        <Header />
        <div className="jobs-container">
          <div className="job-profile-side-bar">
            {this.renderProfileDetailView()}
            <hr className="side-bar-line" />
            {this.renderTypeOfEmployeement()}
            <hr className="side-bar-line" />
            {this.renderSalaryRange()}
          </div>
          <div className="jobs-list-container">
            <div className="user-input-container">
              <input
                type="search"
                className="user-input-box"
                placeholder="Search"
                value={jobSearch}
                onChange={this.updateSearchInput}
              />
              <button
                type="button"
                data-testid="searchButton"
                className="search-button"
                onClick={this.getJobDetails}
              >
                <BsSearch className="search-icon" />
              </button>
            </div>
            {this.renderJobDetails()}
          </div>
        </div>
      </>
    )
  }
}

export default Jobs
