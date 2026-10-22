import { useState } from 'react'
import arrow from '../../assets/arrow.svg'
import './Collapse.scss'

function Collapse({ title, children }) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className={isOpen ? 'collapse collapse--open' : 'collapse'}>
      <button
        type="button"
        className="collapse__header"
        aria-expanded={isOpen}
        onClick={() => setIsOpen(!isOpen)}
      >
        <span className="collapse__title">{title}</span>
        <img className="collapse__icon" src={arrow} alt="" />
      </button>
      {isOpen && <div className="collapse__content">{children}</div>}
    </div>
  )
}

export default Collapse
