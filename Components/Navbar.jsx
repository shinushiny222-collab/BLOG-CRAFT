function Navbar() {
    return (
        <nav className="navbar">

            <h2>BlogCraft</h2>

            <div className="nav-links">
                <a href="/">Home</a>
                <a href="#blogs">Blogs</a>
                <a href="#about">About</a>
                <a href="#contact">Contact</a>
                <a href="#login">Login</a>
            </div>

            <button className="signup-btn">Sign Up</button>

        </nav>
    )
}

export default Navbar