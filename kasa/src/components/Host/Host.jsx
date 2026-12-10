import './Host.scss'

function Host({ name, picture }) {
  // Sur la maquette, le prénom et le nom sont sur deux lignes
  const [firstName, ...lastName] = name.split(' ')

  return (
    <div className="host">
      <p className="host__name">
        <span>{firstName}</span>
        <span>{lastName.join(' ')}</span>
      </p>
      <img className="host__picture" src={picture} alt={name} />
    </div>
  )
}

export default Host
