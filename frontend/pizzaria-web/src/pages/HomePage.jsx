import { Link } from 'react-router-dom';
import { Button, Card, Col, Row } from 'react-bootstrap';
import StatCard from '../components/StatCard';

function HomePage() {
  return (
    <>
      <section className="hero mb-4">
        <div className="hero-copy">
          <p className="eyebrow">Sistema web para TCC</p>
          <h1>Pizzaria Full Stack com React, Spring Boot e SQL Server.</h1>
          <p>
            Interface moderna, API REST, login, cardápio, pedido e base para apresentação
            acadêmica.
          </p>
          <div className="d-flex gap-2 flex-wrap">
            <Button as={Link} to="/cardapio" variant="warning">
              Ver cardápio
            </Button>
            <Button as={Link} to="/pedido" variant="outline-light">
              Abrir pedido
            </Button>
          </div>
        </div>
      </section>

      <Row className="g-3 mb-4">
        <Col md={4}>
          <StatCard title="Pedido" value="01" subtitle="Fluxo base pronto" />
        </Col>
        <Col md={4}>
          <StatCard title="Produtos" value="04" subtitle="Catálogo inicial" />
        </Col>
        <Col md={4}>
          <StatCard title="Tecnologias" value="06+" subtitle="Stack completa do projeto" />
        </Col>
      </Row>

      <Card className="shadow-sm">
        <Card.Body>
          <Card.Title>O que este sistema cobre</Card.Title>
          <Card.Text>
            Login, visualização do cardápio, seleção de itens, cálculo do total, envio do pedido
            e integração com backend.
          </Card.Text>
        </Card.Body>
      </Card>
    </>
  );
}

export default HomePage;
