import { Card } from 'react-bootstrap';

function SobrePage() {
  return (
    <Card className="shadow-sm">
      <Card.Body>
        <Card.Title>Sobre o projeto</Card.Title>
        <Card.Text>
          Este frontend foi organizado para acompanhar as sprints do TCC e demonstrar a
          arquitetura completa do sistema de pizzaria.
        </Card.Text>
      </Card.Body>
    </Card>
  );
}

export default SobrePage;
