import { Card } from 'react-bootstrap';

function StatCard({ title, value, subtitle }) {
  return (
    <Card className="h-100 shadow-sm stat-card">
      <Card.Body>
        <div className="text-uppercase small text-muted">{title}</div>
        <div className="display-6 fw-bold">{value}</div>
        <div className="small">{subtitle}</div>
      </Card.Body>
    </Card>
  );
}

export default StatCard;
