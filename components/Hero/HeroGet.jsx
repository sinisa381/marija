import styles from "./hero.module.scss";
import { FadeInOut, Mask } from "../Transitions";
import { Container, Row, Col } from "react-bootstrap";
import typographyStyles from "../../styles/global/typography.module.scss";
import Icon from "../Icon";
import Button from "../ui/Button";

const HeroGet = ({ isActive, isPrev, isNext, scroll }) => {
  const scrollTo = (elmId) => {
    const position = document
      .querySelector(`#${elmId}`)
      .getBoundingClientRect().top;
    scroll.scrollbar.scrollTo(0, position, 1000);
  };

  return (
    <div className={`${styles.hero} ${isActive ? "active" : ""}`}>
      <Container className="p-0" fluid>
        <Row>
          <Col className="pt-5 pt-lg-0 order-2 order-lg-1" lg={7}>
            <div className={`${styles.heroGetComposition}`}>
              <div>
                <Mask
                  variant="bottom"
                  delay={600}
                  duration={800}
                  isStayVisible={true}
                  isActive={isActive}
                >
                  <div
                    className={`${styles.heroGetImg1}`}
                    style={{ backgroundImage: `url(/img/wife.jpg)` }}
                  >
                    <span>Wife</span>
                  </div>
                </Mask>
              </div>
              <div>
                <Mask
                  variant="bottom"
                  delay={600}
                  duration={800}
                  isStayVisible={true}
                  isActive={isActive}
                >
                  <div
                    className={`${styles.heroGetImg2}`}
                    style={{ backgroundImage: `url(/img/mother.jpg)` }}
                  >
                    <span>
                      <span>Mo</span>ther
                    </span>
                  </div>
                </Mask>
                <Mask
                  variant="bottom"
                  delay={600}
                  duration={800}
                  isStayVisible={true}
                  isActive={isActive}
                >
                  <div
                    className={`${styles.heroGetImg3}`}
                    style={{ backgroundImage: `url(/img/daughter.jpg)` }}
                  >
                    <span>
                      D<span>aughter</span>
                    </span>
                  </div>
                </Mask>
              </div>
              <div>
                <Mask
                  variant="bottom"
                  delay={600}
                  duration={800}
                  isStayVisible={true}
                  isActive={isActive}
                >
                  <div
                    className={`${styles.heroGetImg3} mobile`}
                    style={{ backgroundImage: `url(/img/daughter.jpg)` }}
                  >
                    <span>
                      D<span>aughter</span>
                    </span>
                  </div>
                </Mask>
              </div>
            </div>
          </Col>
          <Col lg={5} className="order-1 order-lg-2">
            <div className={`${styles.heroButtonsRight}`}>
              <Button as="link" link="/" variant="dark">
                Home
              </Button>
            </div>
            <div className={`${styles.heroInner} right pr-s pr-md-g`}>
              <div>
                <FadeInOut delay={300} duration={400} isActive={isActive}>
                  <h1
                    className={`${styles.heroTitleRight} ${typographyStyles.titleBig} mw-720`}
                  >
                    Tell us about your loved ones
                  </h1>
                </FadeInOut>
                <FadeInOut delay={300} duration={600} isActive={isActive}>
                  <p
                    className={`${styles.heroDescriptionRight} ${typographyStyles.textRegular} mw-720`}
                  >
                    This will help us customize a box of products just for you!
                  </p>
                </FadeInOut>
                <div className={`${styles.heroButtonContainerBottom} mt-5`}>
                  <FadeInOut delay={700} duration={850} isActive={isActive}>
                    <div
                      onClick={() => scrollTo("choose-recepients")}
                      className={`${styles.heroButton} bigger link`}
                    >
                      <div>
                        <Icon variant="arrow-down" />
                      </div>
                      <div>
                        <span className={`${typographyStyles.textSemi}`}>
                          Let's go
                        </span>
                      </div>
                    </div>
                  </FadeInOut>
                </div>
              </div>
            </div>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default HeroGet;
