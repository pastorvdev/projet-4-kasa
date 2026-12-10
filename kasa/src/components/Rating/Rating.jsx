import './Rating.scss'

const MAX_RATING = 5

function Rating({ value }) {
 
  const rating = Number(value)
  const stars = Array.from({ length: MAX_RATING }, (_, index) => index < rating)

  return (
    <div className="rating" role="img" aria-label={`Note : ${rating} sur ${MAX_RATING}`}>
      {stars.map((isFilled, index) => (
        <svg
          key={index}
          className={isFilled ? 'rating__star rating__star--filled' : 'rating__star'}
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path d="M12 1.5l3.09 6.83 7.41.8-5.54 5.04 1.55 7.33L12 17.77 5.49 21.5l1.55-7.33L1.5 9.13l7.41-.8L12 1.5z" />
        </svg>
      ))}
    </div>
  )
}

export default Rating
