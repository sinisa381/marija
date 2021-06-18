import { useRef, useState } from "react";
import styles from "./reviews.module.scss";
import { FadeInOut, Mask, MaskAdvanced } from "../Transitions";
import { Container, Row, Col } from "react-bootstrap";
import typographyStyles from "../../styles/global/typography.module.scss";
import { Swiper, SwiperSlide } from "swiper/react";
import Button from "../ui/Button";
import Icon from "../Icon";

const Reviews = ({ data, isActive, isNext, isPrev }) => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const swiper1 = useRef(null);
  const swiper2 = useRef(null);

  const options = {
    slidesPerView: 2.5,
    spaceBetween: 30,
    loop: false,
    dir: "rtl",
    allowTouchMove: false,
    autoplay: {
      delay: 5000,
      disableOnInteraction: false,
    },
    breakpoints: {
      300: {
        slidesPerView: 1.5,
        allowTouchMove: true,
        spaceBetween: 30,
      },
      767: {
        slidesPerView: 1.5,
        allowTouchMove: true,
        spaceBetween: 30,
      },
      1100: {
        slidesPerView: 2.5,
        spaceBetween: 30,
      },
      1500: {
        slidesPerView: 3.5,
        spaceBetween: 30,
      },
      2000: {
        slidesPerView: 3.5,
        spaceBetween: 30,
      },
    },
  };

  const onNext = () => {
    setCurrentSlide(swiper1.current.activeIndex + 1);

    swiper1.current.slideNext();
    swiper2.current.slideNext();
  };

  const onPrev = () => {
    setCurrentSlide(swiper1.current.activeIndex - 1);

    swiper1.current.slidePrev();
    swiper2.current.slidePrev();
  };

  const onSlideChange = (e) => {
    if (window.innerWidth < 880) {
      swiper2.current.slideTo(e.activeIndex);
      setCurrentSlide(e.activeIndex);
    }
  };

  return (
    <div className={`${styles.reviews} ${isActive ? "active" : ""}`}>
      <div className={`${styles.reviewsInner} ${isActive ? "active" : ""}`}>
        <Container className="p-0" fluid>
          <Row>
            <Col md={7} className="position-relative">
              <div className={`${styles.reviewsLabel}`}>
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
                      Reviews.
                    </span>
                  </div>
                </MaskAdvanced>
              </div>
              <div className={`${styles.reviewsImgs}`}>
                <Mask
                  variant="bottom"
                  delay={300}
                  duration={800}
                  isActive={isActive}
                  isNext={isNext}
                  isPrev={isPrev}
                >
                  <Swiper
                    onSlideChange={onSlideChange}
                    speed={600}
                    onSwiper={(swiper) => (swiper1.current = swiper)}
                    {...options}
                    className="mySwiper"
                  >
                    {data.reviews.map((review, i) => (
                      <SwiperSlide key={`ri-${i}`}>
                        <div
                          className={`reviewsImg`}
                          style={{ backgroundImage: `url(/img/${review.img})` }}
                        ></div>
                      </SwiperSlide>
                    ))}
                    <SwiperSlide>
                      <div className={`reviewsImg`}></div>
                    </SwiperSlide>
                    <SwiperSlide>
                      <div className={`reviewsImg`}></div>
                    </SwiperSlide>
                    <SwiperSlide>
                      <div className={`reviewsImg`}></div>
                    </SwiperSlide>
                    <SwiperSlide>
                      <div className={`reviewsImg`}></div>
                    </SwiperSlide>
                    <SwiperSlide>
                      <div className={`reviewsImg`}></div>
                    </SwiperSlide>
                  </Swiper>
                </Mask>
              </div>
            </Col>
            <Col
              md={5}
              className="pl-s pr-s2 pl-md-g pr-md-g d-flex align-items-center"
            >
              <div className={`${styles.reviewsText}`}>
                <Swiper
                  onSwiper={(swiper) => (swiper2.current = swiper)}
                  speed={600}
                  allowTouchMove={false}
                  direction={"vertical"}
                  slidesPerView={1}
                  spaceBetween={0}
                  className="mySwiper"
                >
                  {data.reviews.map((review, i) => (
                    <SwiperSlide key={`ric-${i}`}>
                      <div>
                        <FadeInOut
                          delay={300}
                          duration={400}
                          isActive={isActive}
                          isPrev={isPrev}
                          isNext={isNext}
                        >
                          <div className="mb-3">
                            <span className={`${typographyStyles.textRegular}`}>
                              {review.name}
                            </span>
                          </div>
                        </FadeInOut>
                        <FadeInOut
                          delay={300}
                          duration={400}
                          isActive={isActive}
                          isPrev={isPrev}
                          isNext={isNext}
                        >
                          <div className="mb-3">
                            <span
                              className={`${typographyStyles.textPrimarySmall}`}
                            >
                              {review.label}
                            </span>
                          </div>
                        </FadeInOut>
                        <FadeInOut
                          delay={300}
                          duration={600}
                          isActive={isActive}
                          isPrev={isPrev}
                          isNext={isNext}
                        >
                          <p
                            className={`${typographyStyles.titleBaseMedium} mt-5 mw-720`}
                          >
                            {review.description}
                          </p>
                        </FadeInOut>
                      </div>
                    </SwiperSlide>
                  ))}
                </Swiper>
                <div className={`${styles.reviewsButton}`}>
                  <FadeInOut
                    delay={300}
                    duration={400}
                    isActive={isActive}
                    isPrev={isPrev}
                    isNext={isNext}
                  >
                    <Button
                      onClick={onPrev}
                      disabled={currentSlide == 0}
                      variant="radial-small-primary"
                    >
                      <Icon variant="arrow-left" />
                    </Button>
                  </FadeInOut>
                  <FadeInOut
                    delay={300}
                    duration={400}
                    isActive={isActive}
                    isPrev={isPrev}
                    isNext={isNext}
                  >
                    <Button
                      onClick={onNext}
                      disabled={!(currentSlide < data.reviews.length - 1)}
                      variant="radial-small-primary"
                    >
                      <Icon variant="arrow-right" />
                    </Button>
                  </FadeInOut>
                </div>
              </div>
            </Col>
          </Row>
        </Container>
      </div>
    </div>
  );
};

export default Reviews;
