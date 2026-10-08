import { useParams } from 'react-router-dom'
import './LogementDetail.scss'

function LogementDetail() {
  const { id } = useParams()

  return (
    <section className="logement-detail">
      <h1>Détail du logement</h1>
      <p>Id du logement dans l'URL : {id}</p>
    </section>
  )
}

export default LogementDetail
