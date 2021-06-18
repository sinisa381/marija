import { Container, Row, Col } from "react-bootstrap";
import styles from "./recipients.module.scss";
import typographyStyles from "../../styles/global/typography.module.scss";
import { BlockRecepientDashboard } from "../../components/Block";

const Recepients = ({ data, isActive }) => {
  return (
    <div className={`${styles.recipients}`}>
      <Container fluid>
        <Row>
          {data.map((recipient, i) => (
            <Col key={`coi-${i}`} md={12} className="mb-g">
              <BlockRecepientDashboard slug={recipient.id} data={recipient} onClick={() => {}} />
            </Col>
          ))}
        </Row>
      </Container>
    </div>
  );
};

export default Recepients;
