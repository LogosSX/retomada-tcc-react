import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { Alert, Button, Card, Col, Form, Row } from 'react-bootstrap';
import { useAuth } from '../context/AuthContext';

function LoginPage() {
  const { register, handleSubmit } = useForm({
    defaultValues: {
      email: 'admin@pizzaria.com',
      senha: '123456',
    },
  });
  const navigate = useNavigate();
  const { login } = useAuth();
  const [erro, setErro] = useState('');

  const onSubmit = async (data) => {
    try {
      setErro('');
      await login(data.email, data.senha);
      navigate('/cardapio');
    } catch {
      setErro('Falha no login. Verifique os dados e tente novamente.');
    }
  };

  return (
    <Row className="justify-content-center">
      <Col md={7} lg={5}>
        <Card className="shadow-sm">
          <Card.Body>
            <Card.Title className="mb-3">Acesso do sistema</Card.Title>
            <Card.Text className="text-muted">
              Entre com a conta de demonstração para acessar o cardápio e o pedido.
            </Card.Text>
            {erro ? <Alert variant="danger">{erro}</Alert> : null}
            <Form onSubmit={handleSubmit(onSubmit)}>
              <Form.Group className="mb-3">
                <Form.Label>E-mail</Form.Label>
                <Form.Control type="email" {...register('email', { required: true })} />
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Label>Senha</Form.Label>
                <Form.Control type="password" {...register('senha', { required: true })} />
              </Form.Group>
              <Button type="submit" variant="warning" className="w-100">
                Entrar
              </Button>
            </Form>
          </Card.Body>
        </Card>
      </Col>
    </Row>
  );
}

export default LoginPage;
