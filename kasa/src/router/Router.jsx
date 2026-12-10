import { Routes, Route } from 'react-router-dom'
import Home from '../pages/Home/Home'
import LogementDetail from '../pages/LogementDetail/LogementDetail'
import About from '../pages/About/About'
import NotFound from '../pages/NotFound/NotFound'

function Router() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/logement/:id" element={<LogementDetail />} />
      <Route path="/a-propos" element={<About />} />
      <Route path="/404" element={<NotFound />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}

export default Router
