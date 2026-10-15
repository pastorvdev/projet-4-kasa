import './Banner.scss'

function Banner({ image, text }) {
  return (
    <div className="banner">
      <img className="banner__image" src={image} alt="" />
      {text && <h1 className="banner__text">{text}</h1>}
    </div>
  )
}

export default Banner
