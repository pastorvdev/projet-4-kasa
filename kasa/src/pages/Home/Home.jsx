import { useEffect, useState } from 'react'
import Banner from '../../components/Banner/Banner'
import Card from '../../components/Card/Card'
import bannerImage from '../../assets/banner-home.png'
import './Home.scss'

const API_URL = 'http://localhost:8080/api/properties'

function Home() {
  const [logements, setLogements] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [hasError, setHasError] = useState(false)

  useEffect(() => {
    async function loadLogements() {
      try {
        const response = await fetch(API_URL)
        if (!response.ok) {
          throw new Error(`Erreur HTTP ${response.status}`)
        }
        const data = await response.json()
        setLogements(data)
      } catch {
        setHasError(true)
      } finally {
        setIsLoading(false)
      }
    }

    loadLogements()
  }, [])

  return (
    <section className="home">
      <Banner image={bannerImage} text="Chez vous, partout et ailleurs" />

      {isLoading && <p className="home__message">Chargement des logements…</p>}
      {hasError && (
        <p className="home__message">Impossible de charger les logements.</p>
      )}

      <ul className="home__list">
        {logements.map((logement) => (
          <li key={logement.id}>
            <Card id={logement.id} title={logement.title} cover={logement.cover} />
          </li>
        ))}
      </ul>
    </section>
  )
}

export default Home
