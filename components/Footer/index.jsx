import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import Icon from "../../components/Icon";
import styles from "./footer.module.scss";
import typographyStyles from "../../styles/global/typography.module.scss";
import appConfig from "../../configs/appConfig";
import Button from "../ui/Button";

const Footer = ({ data, isActive, isPrev, isNext }) => {
  const { footer } = appConfig;

  const render = () => {
    switch (data.variant) {
      default:
        return (
          <>
            <div className={`${styles.footerTop}`}>
              <Container fluid className="p-0">
                <Row>
                  <Col md={12}>
                    <div className={`${styles.footerButton}`}>
                      <h2 className={`${typographyStyles.titleLight}`}>
                        Let's start
                      </h2>
                      <Button
                        as="link"
                        link="/get-started"
                        variant="radial-primary"
                      >
                        <Icon variant="arrow-right" />
                      </Button>
                    </div>
                  </Col>
                </Row>
              </Container>
            </div>
            <div className={`${styles.footerBottom}`}>
              <Container fluid className="p-0">
                <Row>
                  <Col
                    lg={8}
                    className="d-flex align-items-center justify-content-center justify-content-lg-start"
                  ></Col>
                  <Col lg={4}>
                    <div className={`${styles.footerSocials}`}>
                      {footer.socials.map((link, i) => (
                        <Button
                          as="url"
                          link={link.link}
                          className={`${i != 0 ? "ml-4" : ""}`}
                          variant="footer-social"
                          key={`fls-${i}`}
                        >
                          <Icon variant={`${link.icon}`} />
                        </Button>
                      ))}
                    </div>
                  </Col>
                </Row>
                <Row className="mt-5">
                  <Col md={12} className="text-center text-lg-left">
                    <span className={`${typographyStyles.smallLight}`}>
                      {footer.copyright}
                    </span>
                  </Col>
                </Row>
              </Container>
            </div>
          </>
        );
    }
  };

  return (
    <div
      className={`${styles.footer} ${data.variant ? data.variant : ""} ${
        isActive ? "active" : ""
      }`}
    >
      <div className={`${styles.footerInner}`}>{render()}</div>
    </div>
  );
};

export default Footer;
