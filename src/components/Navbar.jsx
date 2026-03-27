import { Link } from 'react-router-dom'

function Navbar() {
    return (
        <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
            <Link to="/" className="navbar-brand">Game Tracker</Link>

            <button
                className="navbar-toggler"
                type="button"
                data-bs-toggle="collapse"
                data-bs-target="#navbarNav"
            >
                <span className="navbar-toggler-icon"></span>
            </button>

             <div className="collapse navbar-collapse" id="navbarNav">

            <div className="navbar-nav">
                <Link to="/" className="nav-link">Home</Link>
                <Link to="/add-game" className="nav-link">Add Game</Link>
            </div>

            </div>
        </nav>
    )
}

export default Navbar