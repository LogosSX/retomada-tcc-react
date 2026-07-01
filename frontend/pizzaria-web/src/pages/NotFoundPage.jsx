import { Link } from 'react-router-dom';
import { Button, Card } from 'react-bootstrap';

function NotFoundPage() {
  return (
    <Card className="shadow-sm">
      <Card.Body>
        <Card.Title>Página não encontrada</Card.Title>
        <Button as={Link} to="/" variant="warning">
          Voltar para o início
        </Button>
      </Card.Body>
    </Card>
  );
}

export default NotFoundPage;
