import { useContext, useState, useRef } from "react";
import { Container, Row, Col } from "react-bootstrap";
import styles from "./recipientAdd.module.scss";
import typographyStyles from "../../styles/global/typography.module.scss";
import presetsStyles from "../../styles/global/presets.module.scss";
import Icon from "../../components/Icon";
import Input from "../../components/ui/Input";
import Button from "../../components/ui/Button";
import { Context } from "../../context/context";
import appConfig from "../../configs/appConfig";
import Select from "../../components/ui/Select";
import { fetchAuth } from "../../lib/fetchJson";

const RecipientAdd = ({ data, isActive }) => {
  const {
    user,
    lang: { SaveChanges, Cancel, Relations, TheRecipientAdded },
  } = useContext(Context);
  const [isProcess, setIsProcess] = useState(false);
  const form = useRef(null);
  const [isCompleted, setIsCompleted] = useState(false);
  const [error, setError] = useState(null);

  const onSubmit = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsProcess(true);

    if (e.target.querySelectorAll(".not-valid").length > 0) {
      setIsProcess(false);
    } else {
      const formData = new FormData(e.target);
      let json = {};
      let fields = {};

      formData.forEach((value, key) => {
        key == "lastName" ? (fields["name"] += ` ${value}`) : (fields[key] = value);
      });

      json = fields;
      json.user_id = user.id;

      console.log(json);

      fetch(`${appConfig.apis.recipients}/${user.id}/recipients`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(json),
      })
        .then((response) => response.json())
        .then((result) => {
          setIsProcess(false);
          console.log(result);
          if (result.error) {
            setError(result.error);
            return;
          }
          if (result.errors) {
            setError(Array.isArray(result.errors) ? result.errors[0].title : result.errors);
            return;
          }
          setIsCompleted(true);
        });
    }
  };

  return (
    <div className={`${styles.recipientAdd}`}>
      {!isCompleted ? (
        <form name="recipientForm" onSubmit={onSubmit} ref={form}>
          <Container fluid>
            <Row>
              <Col md={12}>
                <Container fluid className="p-0">
                  <Row>
                    <Col className="mb-g pr-3 pr-md-5" md={6}>
                      <Input variant="dashboard" name="name" className="mt-4" placeholder="First Name" required />
                    </Col>
                    <Col className="mb-g pl-3 pl-md-5" md={6}>
                      <Input variant="dashboard" name="address" className="mt-4" placeholder="Address" required />
                    </Col>
                    <Col className="mb-g pr-3 pr-md-5" md={6}>
                      <Input variant="dashboard" name="lastName" className="mt-4" placeholder="Last Name" required />
                    </Col>
                    <Col className="mb-g pl-3 pl-md-5" md={6}>
                      <Input variant="dashboard" name="address_2" className="mt-4" placeholder="Address 2nd Line" />
                    </Col>
                    <Col className="mb-g pr-3 pr-md-5 d-flex align-items-end" md={6}>
                      <Select onChange={() => {}} placeholder={Relations} className="w-100" name="relation" options={appConfig.relations} />
                    </Col>
                    <Col className="mb-g pl-3 pl-md-5" md={6}>
                      <Input variant="dashboard" type="text" name="zip" className="mt-4" placeholder="Zip Code" required />
                    </Col>
                    <Col className="mb-g pr-3 pr-md-5" md={6}>
                      <Input variant="dashboard" type="tel" name="phone" className="mt-4" placeholder="Phone" required />
                    </Col>
                    <Col className="mb-g pl-3 pl-md-5" md={6}>
                      <Input variant="dashboard" name="city" className="mt-4" placeholder="City" required />
                    </Col>
                    <Col className="mb-g pr-3 pr-md-5" md={6}>
                      <Input variant="dashboard" name="email" type="email" className="mt-4" placeholder="E-mail" required />
                    </Col>
                    <Col className="mb-g pl-3 pl-md-5" md={6}>
                      <Input variant="dashboard" name="state" className="mt-4" placeholder="State" required />
                    </Col>
                    <Col className="mb-g" md={12}>
                      <Input variant="dashboard" name="delivery" className="mt-4" placeholder="Delivery Instructions" required />
                    </Col>
                  </Row>
                  {error && (
                    <div className="text-center mt-1 mb-3">
                      <div className={`${presetsStyles.error}`}>{error}</div>
                    </div>
                  )}
                  <div className="d-flex align-items-center justify-content-end mt-5 mb-5">
                    <Button
                      onClick={(e) => {
                        e.preventDefault();
                      }}
                      variant="transparent"
                    >
                      {Cancel}
                    </Button>
                    <Button type="submit" className="pl-4 pr-4 pl-md-5 pr-md-5" disabled={isProcess} variant="rounded-primary-small">
                      <span>{SaveChanges}</span>{" "}
                      {isProcess && (
                        <span className={`ml-4`}>
                          <Icon className={`loader`} variant="loader" />
                        </span>
                      )}
                    </Button>
                  </div>
                </Container>
              </Col>
            </Row>
          </Container>
        </form>
      ) : (
        <Container fluid>
          <Row>
            <Col>
              <div>
                <h2 className={`${typographyStyles.titleLarge}`}>{TheRecipientAdded}</h2>
              </div>
            </Col>
          </Row>
        </Container>
      )}
    </div>
  );
};

export default RecipientAdd;
