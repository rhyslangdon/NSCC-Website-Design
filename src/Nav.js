import React from 'react';
import { Navbar, Nav as BootstrapNav, Container } from 'react-bootstrap';

function Nav() {
  const linkStyle = {
    '--bs-navbar-hover-color': '#0066cc',
    transition: 'color 0.3s ease, background-color 0.3s ease'
  };

  const handleMouseEnter = (e) => {
    e.target.style.backgroundColor = 'rgba(92, 173, 255, 0.3)';
    e.target.style.borderRadius = '5px';
  };

  const handleMouseLeave = (e) => {
    e.target.style.backgroundColor = 'transparent';
  };

  return (
    <Navbar style={{backgroundColor: '#164181ff'}} variant="dark" expand="lg">
      <Container>
        <Navbar.Brand href="#" className="me-3">
          <img 
            src="https://www.nscc.ca/img/designelements/header/nscc-logo-name.png" 
            alt="Logo" 
            className="d-inline-block align-top img-fluid" 
            style={{maxHeight: '50px', width: 'auto'}}
          />
        </Navbar.Brand>
        
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        
        <Navbar.Collapse id="basic-navbar-nav" className="bg-light rounded-3 mt-2 mt-lg-0">
          <BootstrapNav className="mx-auto flex-column flex-lg-row">
            <BootstrapNav.Link 
              href="#" 
              className="mx-lg-4 mx-1 px-3 text-dark my-2 my-lg-1 fw-medium" 
              style={linkStyle}
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
            >
              Home
            </BootstrapNav.Link>
            
            <BootstrapNav.Link 
              href="#" 
              className="mx-lg-4 mx-1 px-3 text-dark my-2 my-lg-1 fw-medium" 
              style={linkStyle}
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
            >
              Programs
            </BootstrapNav.Link>
            
            <BootstrapNav.Link 
              href="#" 
              className="mx-lg-4 mx-1 px-3 text-dark my-2 my-lg-1 fw-medium" 
              style={linkStyle}
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
            >
              Admissions
            </BootstrapNav.Link>
            
            <BootstrapNav.Link 
              href="#" 
              className="mx-lg-4 mx-1 px-3 text-dark my-2 my-lg-1 text-nowrap fw-medium" 
              style={linkStyle}
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
            >
              Student Life
            </BootstrapNav.Link>
            
            <BootstrapNav.Link 
              href="#" 
              className="mx-lg-4 mx-1 px-3 text-dark my-2 my-lg-1 fw-medium" 
              style={linkStyle}
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
            >
              About
            </BootstrapNav.Link>
          </BootstrapNav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default Nav;