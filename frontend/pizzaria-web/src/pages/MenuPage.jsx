import { useEffect, useMemo, useState } from 'react';
import { Alert, Badge, Button, Card, Col, Row } from 'react-bootstrap';
import api from '../services/api';
import { menu as menuLocal } from '../data/menu';

function MenuPage() {
  const [produtos, setProdutos] = useState([]);
  const [erro, setErro] = useState('');
  const [categoria, setCategoria] = useState('Todas');

  useEffect(() => {
    async function carregarProdutos() {
      try {
        const response = await api.get('/produtos');
        setProdutos(response.data);
      } catch {
        setErro('Backend indisponível. Exibindo cardápio local de apoio.');
        setProdutos(menuLocal);
      }
    }

    carregarProdutos();
  }, []);

  const categorias = useMemo(() => ['Todas', ...new Set(produtos.map((item) => item.categoria || 'Salgadas'))], [produtos]);

  const visiveis = produtos.filter((item) => categoria === 'Todas' || (item.categoria || 'Salgadas') === categoria);

  return (
    <>
      <div className="d-flex justify-content-between align-items-center flex-wrap gap-2 mb-3">
        <div>
          <h1 className="h3 mb-1">Cardápio</h1>
          <p className="text-muted mb-0">Selecione produtos para montar o pedido.</p>
        </div>
        <div className="d-flex flex-wrap gap-2">
          {categorias.map((item) => (
            <Button
              key={item}
              variant={item === categoria ? 'warning' : 'outline-dark'}
              size="sm"
              onClick={() => setCategoria(item)}
            >
              {item}
            </Button>
          ))}
        </div>
      </div>

      {erro ? <Alert variant="warning">{erro}</Alert> : null}

      <Row xs={1} md={2} xl={3} className="g-3">
        {visiveis.map((produto) => (
          <Col key={produto.id}>
            <Card className="h-100 shadow-sm menu-card">
              <Card.Body className="d-flex flex-column">
                <div className="d-flex justify-content-between align-items-start mb-2">
                  <Card.Title className="mb-0">{produto.nome}</Card.Title>
                  <Badge bg="dark">{produto.categoria || 'Salgadas'}</Badge>
                </div>
                <Card.Text className="text-muted">{produto.descricao || 'Produto disponível'}</Card.Text>
                <div className="mt-auto d-flex justify-content-between align-items-center">
                  <strong>R$ {Number(produto.preco).toFixed(2)}</strong>
                  <Button variant="warning" size="sm">
                    Adicionar
                  </Button>
                </div>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </>
  );
}

export default MenuPage;
