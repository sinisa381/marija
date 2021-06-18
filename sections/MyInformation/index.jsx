import { useContext, useState, useRef } from "react";
import { Container, Row, Col } from "react-bootstrap";
import styles from "./myInformation.module.scss";
import typographyStyles from "../../styles/global/typography.module.scss";
import { filterIt } from "../../utils";
import Icon from "../../components/Icon";
import Input from "../../components/ui/Input";
import Button from "../../components/ui/Button";
import { Context } from "../../context/context";

const MyInformation = ({ data, isActive }) => {
  const {
    lang: { SaveChanges, Cancel },
  } = useContext(Context);
  const [isProcess, setIsProcess] = useState(false);
  const form = useRef(null);

  const onSubmit = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsProcess(true);

    if (e.target.querySelectorAll(".not-valid").length > 0) {
      setIsProcess(false);
    } else {
      const formData = new FormData(e.target);
      let json = {
        user: {},
      };
      let fields = {};

      formData.forEach((value, key) => {
        key == "lastName" ? (fields["name"] += ` ${value}`) : (fields[key] = value);
      });

      json.user = fields;

      console.log(json);

      fetch(appConfig.apis.signup, {
        method: "POST",
        headers: {
          "Content-Type": "application/json;charset=utf-8",
        },
        body: JSON.stringify(json),
      })
        .then((response) => response.json())
        .then((result) => {
          setIsProcess(false);
          console.log(result);
        });
    }
  };

  return (
    <div className={`${styles.myInformation}`}>
      <form name="contactForm" onSubmit={onSubmit} ref={form}>
        <Container fluid className="p-0">
          <Row>
            <Col md={4}>
              <div className={`${styles.uploadButton}`}>
                <Icon variant="camera" />
                <Button className={`uploadPlus`} variant="radial-primary">
                  <Icon variant="plus" />
                </Button>
              </div>
            </Col>
            <Col md={8}>
              <Container fluid className="p-0">
                <Row>
                  <Col className="mb-g pr-3 pr-md-5" md={6}>
                    <Input variant="dashboard" name="name" className="mt-4" placeholder="First Name" required />
                  </Col>
                  <Col className="mb-g pl-3 pl-md-5" md={6}>
                    <Input variant="dashboard" name="adress_2" className="mt-4" placeholder="Address 2nd Line" />
                  </Col>
                  <Col className="mb-g pr-3 pr-md-5" md={6}>
                    <Input variant="dashboard" name="lastName" className="mt-4" placeholder="Last Name" required />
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
                  <Col className="mb-g pr-3 pr-md-5" md={6}>
                    <Input variant="dashboard" name="address" className="mt-4" placeholder="Address" required />
                  </Col>
                </Row>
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
    </div>
  );
};

export default MyInformation;
