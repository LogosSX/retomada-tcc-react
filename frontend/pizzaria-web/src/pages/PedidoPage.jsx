import { useEffect, useMemo, useState } from 'react';
import { Alert, Button, Card, Col, Form, ListGroup, Row } from 'react-bootstrap';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';

function PedidoPage() {
  const { session } = useAuth();
  const [itens, setItens] = useState([]);
  const [mensagem, setMensagem] = useState('');
  const [carregando, setCarregando] = useState(false);

  useEffect(() => {
    setItens([
      { produtoId: 1, nome: 'Pizza Calabresa', quantidade: 1, precoUnitario: 39.9 },
      { produtoId: 2, nome: 'Pizza Mussarela', quantidade: 2, precoUnitario: 37.9 },
    ]);
  }, []);

  const total = useMemo(
    () => itens.reduce((acc, item) => acc + item.quantidade * item.precoUnitario, 0),
    [itens],
  );

  const atualizarQuantidade = (produtoId, quantidade) => {
    setItens((atual) =>
      atual.map((item) =>
        item.produtoId === produtoId ? { ...item, quantidade } : item,
      ),
    );
  };

  const confirmarPedido = async () => {
    if (!session?.email) {
      setMensagem('Faça login antes de confirmar o pedido.');
      return;
    }

    setCarregando(true);
    try {
      await api.post('/pedidos', {
        usuarioId: 1,
        itens: itens.map((item) => ({
          produtoId: item.produtoId,
          quantidade: item.quantidade,
          precoUnitario: item.precoUnitario,
        })),
      });
      setMensagem('Pedido enviado com sucesso.');
    } catch {
      setMensagem('Não foi possível enviar o pedido agora.');
    } finally {
      setCarregando(false);
    }
  };

  return (
    <Row className="justify-content-center">
      <Col lg={10} xl={8}>
        <Card className="shadow-sm">
          <Card.Body>
            <div className="d-flex justify-content-between align-items-start flex-wrap gap-2 mb-3">
              <div>
                <Card.Title className="mb-1">Pedido atual</Card.Title>
                <Card.Text className="text-muted mb-0">Revise os itens e confirme o envio.</Card.Text>
              </div>
              <div className="text-end">
                <div className="small text-muted">Usuário logado</div>
                <strong>{session?.email || 'Não autenticado'}</strong>
              </div>
            </div>

            {mensagem ? <Alert variant="info">{mensagem}</Alert> : null}

            <ListGroup className="mb-3">
              {itens.map((item) => (
                <ListGroup.Item key={item.produtoId}>
                  <Row className="align-items-center g-2">
                    <Col md={5}>
                      <strong>{item.nome}</strong>
                    </Col>
                    <Col md={3}>
                      <Form.Control
                        type="number"
                        min="1"
                        value={item.quantidade}
                        onChange={(e) => atualizarQuantidade(item.produtoId, Number(e.target.value))}
                      />
                    </Col>
                    <Col md={4} className="text-md-end">
                      R$ {(item.quantidade * item.precoUnitario).toFixed(2)}
                    </Col>
                  </Row>
                </ListGroup.Item>
              ))}
            </ListGroup>

            <div className="d-flex justify-content-between align-items-center flex-wrap gap-2">
              <strong>Total: R$ {total.toFixed(2)}</strong>
              <Button variant="warning" onClick={confirmarPedido} disabled={carregando}>
                {carregando ? 'Enviando...' : 'Confirmar pedido'}
              </Button>
            </div>
          </Card.Body>
        </Card>
      </Col>
    </Row>
  );
}

export default PedidoPage;
