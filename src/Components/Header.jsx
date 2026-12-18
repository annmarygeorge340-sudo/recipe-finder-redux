import React from 'react'
import { FaHeart, FaHome } from 'react-icons/fa'
import { Link } from 'react-router-dom'

function Header() {
  return (
    <nav className="navbar navbar-expand-lg bg-white shadow-sm py-3">
      <div className="container">

        <Link className="navbar-brand fw-bold fs-3" to="/">
          <span style={{ color: '#C87941' }}>Recipe</span>
          <span style={{ color: '#3B2923' }}>Finder.</span>
        </Link>

        <div className="d-flex align-items-center gap-4">
          <Link to="/" className="text-decoration-none fw-semibold" style={{ color: '#3B2923' }}>
           <FaHome color='brown' /> Home
          </Link>

          <Link to="/favourites" className="text-decoration-none fw-semibold" style={{ color: '#3B2923' }}>
            Favourites <FaHeart color='red' />
          </Link>
        </div>

      </div>
    </nav>
  )
}

export default Header