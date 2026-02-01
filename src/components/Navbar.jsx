const Navbar = () => (
  <nav className="navbar navbar-expand-lg navbar-dark sticky-top mb-5 shadow-sm" 
       style={{ 
         background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)',
         backdropFilter: 'blur(10px)',
         borderBottom: '1px solid rgba(255, 255, 255, 0.1)'
       }}>
    <div className="container">
      <a className="navbar-brand d-flex align-items-center fw-bolder" href="#">
        <div className="bg-info rounded-circle me-2 d-flex justify-content-center align-items-center" 
             style={{ width: '35px', height: '35px' }}>
          <span className="text-dark" style={{ fontSize: '1.2rem' }}>A</span>
        </div>
        <span className="text-white">ADAM</span><span className="text-info">STORE</span>
      </a>
      
      {/* Tombol Hamburger */}
      <button 
        className="navbar-toggler shadow-none border-0" 
        type="button" 
        data-bs-toggle="collapse" 
        data-bs-target="#navbarNavMain" 
        aria-controls="navbarNavMain" 
        aria-expanded="false" 
        aria-label="Toggle navigation"
      >
        <span className="navbar-toggler-icon"></span>
      </button>

      {/* Menu yang akan muncul/hilang */}
      <div className="collapse navbar-collapse" id="navbarNavMain">
        <ul className="navbar-nav ms-auto align-items-center">
          <li className="nav-item">
            <a className="nav-link active px-3" href="#">Home</a>
          </li>
          <li className="nav-item">
            <a className="nav-link px-3 text-white-50" href="#">Products</a>
          </li>
          <li className="nav-item ms-lg-3 mt-2 mt-lg-0">
            <span className="badge rounded-pill bg-info text-dark fw-bold px-3 py-2">
              Batch 3 Milestone
            </span>
          </li>
        </ul>
      </div>
    </div>
  </nav>
);

export default Navbar;