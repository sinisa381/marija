import styles from "./hero.module.scss";
import { FadeInOut, Mask } from "../Transitions";
import { Container, Row, Col } from "react-bootstrap";
import typographyStyles from "../../styles/global/typography.module.scss";
import Icon from "../Icon";
import Button from "../ui/Button";
import Link from "next/link";

const Hero = ({ isActive, isPrev, isNext }) => {
  return (
    <div className={`${styles.hero} ${isActive ? "active" : ""}`}>
      <Container className="p-0" fluid>
        <Row>
          <Col lg={7}>
            <div className={`${styles.heroButtons}`}>
              <Button as="link" link="/get-started" variant="dark">
                Get Started
              </Button>
            </div>
            <div className={`${styles.heroInner} pr-md-g`}>
              <div className={`${styles.heroButtonContainer}`}>
                <FadeInOut delay={700} duration={850} isActive={isActive}>
                  <Link passHref href="/get-started">
                    <a className={`${styles.heroButton} link`}>
                      <div>
                        <Icon variant="arrow-right" />
                      </div>
                      <div>
                        <span className={`${typographyStyles.textSemi}`}>
                          Get Started
                        </span>
                      </div>
                    </a>
                  </Link>
                </FadeInOut>
              </div>
              <div>
                <FadeInOut delay={300} duration={400} isActive={isActive}>
                  <h1 className={`${typographyStyles.titleBig} mw-720`}>
                    Personalized gift for your loved ones
                  </h1>
                </FadeInOut>
                <FadeInOut delay={300} duration={600} isActive={isActive}>
                  <p className={`${typographyStyles.textRegular} mw-720`}>
                    Tell us about the loved ones in your life and we’ll make
                    sure every gift is at their doorstep on time, forever.
                  </p>
                </FadeInOut>
                <Container className={`p-0 mt-2 mt-lg-5`}>
                  <Row>
                    <Col md={4} xs={5}>
                      <FadeInOut delay={350} duration={700} isActive={isActive}>
                        <div className={`${styles.column}`}>
                          <Icon variant="birthday" />
                          <span
                            className={`ml-2 ml-lg-4 ${typographyStyles.textMedium}`}
                          >
                            Birthdays
                          </span>
                        </div>
                      </FadeInOut>
                    </Col>
                    <Col md={6} xs={7}>
                      <FadeInOut delay={400} duration={750} isActive={isActive}>
                        <div className={`${styles.column}`}>
                          <Icon variant="earth" />
                          <span
                            className={`ml-2 ml-lg-4 ${typographyStyles.textMedium}`}
                          >
                            International Holidays
                          </span>
                        </div>
                      </FadeInOut>
                    </Col>
                  </Row>
                  <Row>
                    <Col md={4} xs={5}>
                      <FadeInOut delay={450} duration={800} isActive={isActive}>
                        <div className={`${styles.column}`}>
                          <Icon variant="calendar" />
                          <span
                            className={`ml-2 ml-lg-4 ${typographyStyles.textMedium}`}
                          >
                            Annuals
                          </span>
                        </div>
                      </FadeInOut>
                    </Col>
                    <Col md={6} xs={7}>
                      <FadeInOut delay={500} duration={850} isActive={isActive}>
                        <div className={`${styles.column}`}>
                          <Icon variant="gift" />
                          <span
                            className={`ml-2 ml-lg-4 ${typographyStyles.textMedium}`}
                          >
                            Just Because
                          </span>
                        </div>
                      </FadeInOut>
                    </Col>
                  </Row>
                </Container>
              </div>
            </div>
          </Col>
          <Col className="pt-5 pt-lg-0" lg={5}>
            <Mask
              variant="bottom"
              delay={600}
              duration={800}
              isStayVisible={true}
              isActive={isActive}
            >
              <div
                className={`${styles.heroImg}`}
                style={{ backgroundImage: `url(/img/leonardo-wong.jpg)` }}
              ></div>
            </Mask>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default Hero;
