import { useContext } from "react";
import typographyStyles from "../../styles/global/typography.module.scss";
import styles from "./block.module.scss";
import { Context } from "../../context/context";
import Button from "../../components/ui/Button";
import { Container, Row, Col } from "react-bootstrap";
import { BarRecipient } from "../Bar";

const BlockEventDashboard = ({
  data,
  isSelected,
  onClick,
  className,
  variant,
}) => {
  const {
    lang: { AddRecipients, recipients },
  } = useContext(Context);

  return (
    <>
      <div
        className={`${styles.blockEvent} ${variant ? variant : ""} ${
          className ? className : ""
        } ${isSelected ? "selected" : ""}`}
      >
        <Container fluid className="p-0">
          <Row>
            <Col md={6}>
              <span className={`${typographyStyles.textLightMd}`}>
                {data.event_date}
              </span>
            </Col>
            <Col md={6} className="text-right">
              <span className={`${typographyStyles.textMedium}`}>
                {data.event_name}
              </span>
            </Col>
          </Row>
          <Row className="mt-4 mb-3">
            <Col md={6}>
              <span className={`${typographyStyles.textLightMd}`}>
                {data.recipients.length} {recipients}:
              </span>
            </Col>
          </Row>
          <Row>
            <Col>
              <div>
                {data.recipients.map((recipient, i) => (
                  <BarRecipient
                    className="mb-4"
                    key={`br-${i}`}
                    data={recipient}
                  />
                ))}
              </div>
            </Col>
          </Row>
          <Row>
            <Col>
              <Button className="w-100 mt-2" variant="rounded-primary-small">
                <span>{AddRecipients}</span>
              </Button>
            </Col>
          </Row>
        </Container>
      </div>
    </>
  );
};

export default BlockEventDashboard;
