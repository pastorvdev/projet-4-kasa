import { useState } from 'react'
import chevron from '../../assets/chevron.svg'
import './Slideshow.scss'

function Slideshow({ pictures, title }) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const total = pictures.length
  const hasSeveralPictures = total > 1

  function showPrevious() {
    setCurrentIndex((currentIndex - 1 + total) % total)
  }

  function showNext() {
    setCurrentIndex((currentIndex + 1) % total)
  }

  return (
    <div className="slideshow">
      <img
        key={currentIndex}
        className="slideshow__image"
        src={pictures[currentIndex]}
        alt={`${title}, photo ${currentIndex + 1} sur ${total}`}
      />

      {hasSeveralPictures && (
        <>
          <button
            type="button"
            className="slideshow__arrow slideshow__arrow--previous"
            onClick={showPrevious}
            aria-label="Photo précédente"
          >
            <img src={chevron} alt="" />
          </button>
          <button
            type="button"
            className="slideshow__arrow slideshow__arrow--next"
            onClick={showNext}
            aria-label="Photo suivante"
          >
            <img src={chevron} alt="" />
          </button>
          <p className="slideshow__counter">
            {currentIndex + 1}/{total}
          </p>
        </>
      )}
    </div>
  )
}

export default Slideshow
