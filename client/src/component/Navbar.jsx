import img from '../img/logo.png'
import { MdPermPhoneMsg } from "react-icons/md";
import Button from 'react-bootstrap/Button';
import Container from 'react-bootstrap/Container';
import Form from 'react-bootstrap/Form';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import Offcanvas from 'react-bootstrap/Offcanvas';


const NavComp = () => {
  return (
    <>      {/* NAVBAR */}
      <Navbar collapseOnSelect expand='lg' data-bs-theme="dark"  className="bg-body-dark ">
          <Container fluid>
            <Navbar.Brand href="#"><img src={img} alt=""height={100} /></Navbar.Brand>
            <Navbar.Toggle aria-controls={`offcanvasNavbar-expand`} />
            <Navbar.Offcanvas
              id={`offcanvasNavbar-expand`}
              aria-labelledby={`offcanvasNavbarLabel-expand`}
              placement="end"
            >
              <Offcanvas.Header closeButton >
                <Offcanvas.Title  id={`offcanvasNavbarLabel-expand`}>
                 <img src={img} alt="" height={100} />
                </Offcanvas.Title>
              </Offcanvas.Header>
              <Offcanvas.Body className='navbody'>
                <Nav className="justify-content-end flex-grow-1 pe-3 gap-lg-5">
                  <Nav.Link href="/">Home</Nav.Link>
                  <Nav.Link href="/services">Service</Nav.Link>
                  <Nav.Link href="/pricing">Pricing</Nav.Link>
               
                 
                </Nav>
                 
                <Nav.Link href="tel:0411667860" className="phone-link animations"
                   style={{display:'felx', alignItems:'center',color:'white',boxShadow:'0 1px 1px 0.1px #201f1f ', 
                   padding:"10px", borderRadius:'5px', backgroundColor:'#c8172e'}}>
                    <MdPermPhoneMsg /> 0452 207 431
                    </Nav.Link>
              </Offcanvas.Body>
           
            </Navbar.Offcanvas>
          </Container>
        </Navbar></>
  )
}

export default NavComp