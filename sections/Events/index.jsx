import { Container, Row, Col } from "react-bootstrap"
import styles from './events.module.scss'
import typographyStyles from "../../styles/global/typography.module.scss"
import { BlockEventDashboard } from "../../components/Block"

const Events = ({ data, isActive, onChange, recipients, onRemove }) => {

  return <div className={`${styles.events}`}>
    <Container fluid>
      <Row>
        {data.map((event, i) => (
          <Col key={`cei-${i}`} md={6} className="mb-g">
            <BlockEventDashboard data={event} onClick={() => {}}/>
          </Col>
        ))}
      </Row>
    </Container>
  </div>
}

export default Events;
