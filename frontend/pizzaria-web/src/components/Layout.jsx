import { Link, NavLink, Outlet } from 'react-router-dom';
import { Container, Nav, Navbar } from 'react-bootstrap';

function Layout() {
  return (
    <>
      <Navbar expand="lg" className="app-navbar mb-4">
        <Container>
          <Navbar.Brand as={Link} to="/">
            Pizzaria TCC
          </Navbar.Brand>
          <Navbar.Toggle aria-controls="nav" />
          <Navbar.Collapse id="nav">
            <Nav className="ms-auto">
              <Nav.Link as={NavLink} to="/" end>
                Login
              </Nav.Link>
              <Nav.Link as={NavLink} to="/cardapio">
                Cardápio
              </Nav.Link>
              <Nav.Link as={NavLink} to="/pedido">
                Pedido
              </Nav.Link>
              <Nav.Link as={NavLink} to="/sobre">
                Sobre
              </Nav.Link>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>
      <Container className="pb-5">
        <Outlet />
      </Container>
    </>
  );
}

export default Layout;
