import {Component} from 'react'
import JobItemCard from '../JobItemCard'
import './index.css'

class JobsDetails extends Component {
  render() {
    const {details} = this.props
    return (
      <>
        <ul className="job-container-un-list">
          {details.map(eachItem => (
            <JobItemCard key={eachItem.id} jobDetails={eachItem} />
          ))}
        </ul>
      </>
    )
  }
}

export default JobsDetails
