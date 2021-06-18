import styles from "./about.module.scss";
import { FadeInOut, Mask, MaskAdvanced } from "../Transitions";
import { Container, Row, Col } from "react-bootstrap";
import typographyStyles from "../../styles/global/typography.module.scss";
import Button from "../ui/Button";
import Icon from "../Icon";

const About = ({ isActive, isNext, isPrev }) => {
  return (
    <div className={`${styles.about} ${isActive ? "active" : ""}`}>
      <Container className="pl-0" fluid>
        <Row>
          <Col lg={5} className="d-flex align-items-center pr-0">
            <Mask
              variant="bottom"
              delay={300}
              duration={800}
              isActive={isActive}
              isNext={isNext}
              isPrev={isPrev}
            >
              <div className={`${styles.img}`}>
                <img src="/img/alabaster-co.jpg" alt="" />
              </div>
            </Mask>
          </Col>
          <Col
            lg={7}
            className="pl-s pr-s2 pl-md-g pr-md-g d-flex align-items-center"
          >
            <div>
              <MaskAdvanced
                variant="bottom"
                delay={800}
                duration={600}
                isActive={isActive}
                isPrev={isPrev}
                isNext={isNext}
              >
                <div>
                  <span className={`${typographyStyles.labelVertical}`}>
                    A bit about us.
                  </span>
                </div>
              </MaskAdvanced>
              <div className={`${styles.labelOffset}`}>
                <FadeInOut
                  delay={300}
                  duration={400}
                  isActive={isActive}
                  isPrev={isPrev}
                  isNext={isNext}
                >
                  <h2 className={`${typographyStyles.titleMedium} mw-720`}>
                    Here to help
                  </h2>
                </FadeInOut>
                <FadeInOut
                  delay={300}
                  duration={600}
                  isActive={isActive}
                  isPrev={isPrev}
                  isNext={isNext}
                >
                  <p className={`${typographyStyles.textLight} mw-720`}>
                    E-Commerce platform that allows you to gift your loved ones.
                    Lorem, ipsum dolor sit amet consectetur adipisicing elit.
                    Sequi nemo porro voluptates dolores ad! Autem facilis,
                    soluta repudiandae aperiam natus quasi culpa nam nulla fuga!
                    Soluta eligendi at earum nisi.
                  </p>
                </FadeInOut>
                <FadeInOut
                  delay={350}
                  duration={700}
                  isActive={isActive}
                  isPrev={isPrev}
                  isNext={isNext}
                >
                  <div className="mt-3 mt-lg-5 text-right">
                    <Button variant="link">
                      <span className="mr-3">More</span>
                      <Icon variant="arrow-right" />
                    </Button>
                  </div>
                </FadeInOut>
              </div>
            </div>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default About;
