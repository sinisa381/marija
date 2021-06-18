import { useState, useEffect } from "react";
import { Container, Row, Col } from "react-bootstrap";
import styles from "./chooseRecipients.module.scss";
import typographyStyles from "../../styles/global/typography.module.scss";
import { BlockRecepient } from "../Block";
import { filterIt } from "../../utils";

const ChooseRecipients = ({ data, isActive, onChange, recipients }) => {
  const [selected, setSelected] = useState(recipients?.map((elm) => elm.id));

  useEffect(() => {
    setSelected(recipients.map((elm) => elm.id));
  }, [recipients]);

  const onSelect = (i) => {
    const list =
      selected.indexOf(i) != -1
        ? selected.filter((item) => i != item)
        : [...selected, i];
    setSelected(list);
    if (onChange)
      onChange(
        list.map((item) => ({
          id: item,
          relation: data.list[item].name,
          name: "",
          events: [],
          recipient_events: [],
        })),
      );
  };

  return (
    <div className={`${styles.chooseRecipients}`} id="choose-recepients">
      <Container className="p-0">
        <Row>
          <Col>
            <div className="text-center">
              <h3 className={`mb-4`}>{data.title}</h3>
              <p className={`${typographyStyles.textLight}`}>
                {data.description}
              </p>
            </div>
          </Col>
        </Row>
        <Row className="mt-5">
          {data.list.map((item, i) => (
            <Col className="mb-g" lg={4} xs={6} key={`ri-${i}`}>
              <BlockRecepient
                onClick={() => onSelect(i)}
                isSelected={selected.indexOf(i) != -1}
              >
                {item.name}
              </BlockRecepient>
            </Col>
          ))}
        </Row>
      </Container>
    </div>
  );
};

export default ChooseRecipients;
