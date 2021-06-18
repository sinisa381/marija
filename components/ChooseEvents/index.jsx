import { useEffect, useState } from "react";
import { Container, Row, Col } from "react-bootstrap";
import styles from "./chooseEvents.module.scss";
import typographyStyles from "../../styles/global/typography.module.scss";
import { BlockRecepient } from "../Block";
import { filterIt } from "../../utils";
import Icon from "../Icon";
import Input from "../ui/Input";

const ChooseEvents = ({ data, isActive, onChange, recipients, onRemove }) => {
  const [selected, setSelected] = useState(recipients.map((elm) => elm));

  useEffect(() => {
    setSelected(recipients.map((elm) => elm));
  }, [recipients]);

  const onSelect = (i, z) => {
    const list = selected.map((item) => {
      if (item.id == i) {
        return {
          ...item,
          events:
            item.events.indexOf(z) == -1
              ? [...item.events, z]
              : item.events.filter((el) => el != z),
          recipient_events:
            filterIt(item.recipient_events, z, "id").length == 0
              ? [
                  ...item.recipient_events,
                  { id: z, event_name: data.events.list[z].name },
                ]
              : item.recipient_events.filter((el) => el.id != z),
        };
      } else {
        return item;
      }
    });

    if (onChange) onChange(list);

    setSelected(list);
  };

  const onDelete = (id) => {
    const list = selected.filter((item) => (item.id == id ? false : true));
    if (onRemove) onRemove(list);

    setSelected(list);
  };

  const onNameChange = (id, value) => {
    const list = selected.map((item) =>
      item.id == id ? { ...item, name: value } : item,
    );
    if (onChange) onChange(list);

    setSelected(list);
  };

  return (
    <div className={`${styles.chooseEvents}`}>
      <Container fluid className="p-0">
        <Row>
          <Col>
            <div className="text-center">
              <h3 className={`mb-4`}>{data.events.title}</h3>
              <p className={`${typographyStyles.textLight}`}>
                {data.events.description}
              </p>
            </div>
          </Col>
        </Row>
        {recipients?.map((item, i) => (
          <Row className="mt-5" key={`ri-${i}`}>
            <Col className="mb-g" md={3}>
              <div className={`${styles.recipientRow}`}>
                <div>
                  <span className={`${typographyStyles.titleBaseMedium}`}>
                    {data.recipients.list[item.id].name}
                  </span>
                </div>
                <div onClick={() => onDelete(item.id)} className="link">
                  <Icon variant="close" />
                </div>
              </div>
              <Input
                defaultValue={item.name}
                onChange={(e) => onNameChange(item.id, e.target.value)}
                className="mt-4"
                placeholder="Add Name"
              />
            </Col>
            <Col className="mb-g" md={9} key={`ri-${i}`}>
              <Container fluid className="p-0">
                <Row>
                  {data.events.list.map((event, z) => (
                    <Col className="mb-g" md={3} xs={6} key={`rei-${z}`}>
                      <BlockRecepient
                        variant="small"
                        onClick={() => onSelect(item.id, z)}
                        isSelected={
                          filterIt(selected, item.id, "id")[0]?.events?.indexOf(
                            z,
                          ) != -1
                        }
                      >
                        {event.name}
                      </BlockRecepient>
                    </Col>
                  ))}
                </Row>
              </Container>
            </Col>
          </Row>
        ))}
      </Container>
    </div>
  );
};

export default ChooseEvents;
