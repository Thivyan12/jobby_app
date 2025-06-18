import { useParams } from 'react-router-dom'
import JobDetailedView from './JobDetailedView'

const JobDetailedViewWrapper = () => {
  const params = useParams()
  return <JobDetailedView params={params} />
}

export default JobDetailedViewWrapper
