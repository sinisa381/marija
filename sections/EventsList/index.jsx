import { useContext, useState, useEffect } from "react";
import { Container, Row, Col } from "react-bootstrap";
import styles from "./eventsList.module.scss";
import { useRouter } from "next/router";
import typographyStyles from "../../styles/global/typography.module.scss";
import { BlockOrder } from "../../components/Block";
import { filterIt } from "../../utils";
import Icon from "../../components/Icon";
import Select from "../../components/ui/Select";
import Input from "../../components/ui/Input";
import { Context } from "../../context/context";
import appConfig from "../../configs/appConfig";
import Button from "../../components/ui/Button";
import DatePicker from "../../components/ui/DatePicker";

const EventsList = ({ data, isActive, slug }) => {
  const [isProcess, setIsProcess] = useState(false);
  const [recipientEvents, setRecipientEvents] = useState([]);
  const router = useRouter();

  const {
    deleteRecipientEvent,
    saveRecipientEvents,
    createRecipientEvent,
    lang: { EventName, Date: DDate, Deleteevent, SaveChanges, Cancel },
  } = useContext(Context);

  useEffect(() => {
    setRecipientEvents(data);
  }, [data]);

  const handleChangeSelect = (ev, id, name) => {
    setRecipientEvents((prev) => prev?.map((item) => (item.id == id ? { ...item, [name]: ev.value } : item)));
  };

  const handleSave = () => {
    saveRecipientEvents(recipientEvents, slug);
    router.push("/dashboard/recipients");
  };

  return (
    <div className={`${styles.eventsList}`}>
      {recipientEvents && (
        <Container fluid>
          {recipientEvents?.map((event, i) => (
            <Row key={event.id} style={{ flexWrap: "nowrap" }} className="mb-5 d-flex justify-content-center ">
              <Col className="mb-g" md={4} className={styles.inputList}>
                <Input defaultValue={event.event_type} onChange={(e) => handleChangeSelect(e.target, event.id, "event_type")} name="event_type" placeholder="Mr Thoughtful" />
              </Col>
              <Col className="mb-g" md={4} className={styles.inputList}>
                <Select onChange={(a) => handleChangeSelect(a, event.id, "event_name")} placeholder={EventName} defaultValue={event.event_name ? { value: event.event_name, label: event.event_name } : null} options={appConfig.events} />
              </Col>
              <Col md={4} className={styles.inputList}>
                <DatePicker id={event.id} onChange={handleChangeSelect} defaultValue={event.event} placeholder={DDate} />
              </Col>
              <Col md={4} className="d-flex align-items-center justify-content-end justify-content-md-start  pt-5 pt-md-0">
                <div className={`${styles.eventDelete} link`} onClick={() => deleteRecipientEvent(event.id, slug)}>
                  <Icon variant="trash-outline" />
                  {Deleteevent}
                </div>
              </Col>
            </Row>
          ))}

          <Row>
            <Col>
              <Button onClick={() => createRecipientEvent(slug)} type="button" className="radial-small-primary">
                Add More
              </Button>
            </Col>
          </Row>
          <Row>
            <Col>
              <div className="d-flex align-items-center justify-content-end mt-5 mb-5">
                <Button
                  onClick={(e) => {
                    e.preventDefault();
                    router.push("/dashboard/recipients");
                  }}
                  variant="transparent"
                >
                  {Cancel}
                </Button>
                <Button onClick={handleSave} type="submit" className="pl-4 pr-4 pl-md-5 pr-md-5 " disabled={isProcess} variant="rounded-primary-small">
                  <span>{SaveChanges}</span>{" "}
                  {isProcess && (
                    <span className={`ml-4`}>
                      <Icon className={`loader`} variant="loader" />
                    </span>
                  )}
                </Button>
              </div>
            </Col>
          </Row>
        </Container>
      )}
    </div>
  );
};

export default EventsList;
