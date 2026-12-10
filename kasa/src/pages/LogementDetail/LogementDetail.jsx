import { useEffect, useState } from 'react'
import { Navigate, useParams } from 'react-router-dom'
import Slideshow from '../../components/Slideshow/Slideshow'
import Tag from '../../components/Tag/Tag'
import Host from '../../components/Host/Host'
import Rating from '../../components/Rating/Rating'
import Collapse from '../../components/Collapse/Collapse'
import { API_URL } from '../../api'
import './LogementDetail.scss'

function LogementDetail() {
  const { id } = useParams()
  const [logement, setLogement] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const [isNotFound, setIsNotFound] = useState(false)
  const [hasError, setHasError] = useState(false)

  useEffect(() => {
    async function loadLogement() {
      setIsLoading(true)
      setIsNotFound(false)
      setHasError(false)
      try {
        const response = await fetch(`${API_URL}/${id}`)
        if (response.status === 404) {
          setIsNotFound(true)
          return
        }
        if (!response.ok) {
          throw new Error(`Erreur HTTP ${response.status}`)
        }
        const data = await response.json()
        setLogement(data)
      } catch {
        setHasError(true)
      } finally {
        setIsLoading(false)
      }
    }

    loadLogement()
  }, [id])

 
  if (isNotFound) {
    return <Navigate to="/404" replace />
  }

  return (
    <section className="logement-detail">
      {isLoading && <p className="logement-detail__message">Chargement du logement…</p>}
      {hasError && (
        <p className="logement-detail__message">Impossible de charger ce logement.</p>
      )}

      {!isLoading && logement && (
        <>
          <Slideshow key={logement.id} pictures={logement.pictures} title={logement.title} />

          <div className="logement-detail__infos">
            <div className="logement-detail__main">
              <h1 className="logement-detail__title">{logement.title}</h1>
              <p className="logement-detail__location">{logement.location}</p>
              <ul className="logement-detail__tags">
                {logement.tags.map((tag) => (
                  <li key={tag}>
                    <Tag label={tag} />
                  </li>
                ))}
              </ul>
            </div>

            <div className="logement-detail__aside">
              <Host name={logement.host.name} picture={logement.host.picture} />
              <Rating value={logement.rating} />
            </div>
          </div>

          <div className="logement-detail__collapses">
            <Collapse title="Description">
              <p>{logement.description}</p>
            </Collapse>
            <Collapse title="Équipements">
              <ul className="logement-detail__equipments">
                {logement.equipments.map((equipment) => (
                  <li key={equipment}>{equipment}</li>
                ))}
              </ul>
            </Collapse>
          </div>
        </>
      )}
    </section>
  )
}

export default LogementDetail
