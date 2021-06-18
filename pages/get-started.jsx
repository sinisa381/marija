import Head from "next/head";
import { useContext, useState, useRef, useEffect } from "react";
import appConfig from "../configs/appConfig";
import { Context } from "../context/context";

import Logo from "../components/Logo";
import { Layout } from "../components/Layout";
import { pages } from "../configs/pages/dynamic";
import { filterIt } from "../utils";
import Section from "../components/Section";
import { HeroGet } from "../components/Hero";
import ChooseRecepients from "../components/ChooseRecipients";
import ScrollBarWrapper from "../components/ScrollbarWrapper";
import Button from "../components/ui/Button";
import Progress from "../components/Progress";
import { Swiper, SwiperSlide } from "swiper/react";
import ChooseEvents from "../components/ChooseEvents";
import ChooseGifts from "../components/ChooseGifts";
import typographyStyles from "../styles/global/typography.module.scss";

const GetStarted = () => {
  const {
    lang: { ThanksSignIn },
  } = useContext(Context);
  const page = filterIt(pages, "/get-started", "link")[0];
  const [play, setPlay] = useState(false);
  const [isDarkSection, setIsDarkSection] = useState(false);
  const [step, setStep] = useState(0);
  const scroll = useRef(null);
  const isCanDetect = useRef(true);
  const [isActiveProgress, setIsActiveProgress] = useState(false);
  const { speed } = appConfig;
  const swiper = useRef(null);
  const [selected, setSelected] = useState([]);

  useEffect(() => {
    setTimeout(() => {
      setPlay(true);
    }, appConfig.speed);
  }, []);

  useEffect(() => {
    if (scroll.current) {
      scroll.current.scrollbar.addListener((status) => {
        if (isCanDetect.current) {
          isCanDetect.current = false;
          if (window.innerWidth > 880) {
            setIsActiveProgress(status.offset.y > window.innerHeight / 2);
          } else {
            setIsActiveProgress(true);
          }
          const timer = setTimeout(() => {
            isCanDetect.current = true;
            clearTimeout(timer);
          }, 100);
        }
      });
    }
  }, [scroll.current]);

  const onNext = () => {
    setStep(step < 3 ? step + 1 : step);
    swiper.current.slideNext();
    swiper.current.updateAutoHeight(0);
  };

  const onPrev = () => {
    setStep(step > 0 ? step - 1 : step);
    swiper.current.slidePrev();
    swiper.current.updateAutoHeight(0);
  };

  const checkEventsValidation = () => {
    let disabled = false;

    selected.forEach((item) => {
      if (!item.name) disabled = true;
      if (item.events.length == 0) disabled = true;
    });

    return disabled;
  };

  return (
    <>
      <Head>
        <title>{page.title}</title>
        <meta property="og:description" content={page.description}></meta>
        <meta name="description" content={page.description}></meta>
        <link rel="icon" href="/img/favicon.ico" />
      </Head>
      <Layout>
        <Logo isWhite={isDarkSection} />
        <ScrollBarWrapper
          onInit={(e) => {
            if (e) scroll.current = e;
          }}
        >
          <Section>
            <HeroGet scroll={scroll.current} isActive={play} />
          </Section>
          <Swiper
            onSwiper={(sw) => (swiper.current = sw)}
            autoHeight={true}
            allowTouchMove={false}
            speed={speed * 2}
            spaceBetween={0}
            pagination={{ clickable: true }}
            className="swiper-base"
          >
            <SwiperSlide>
              {({ isActive, isPrev, isNext }) => (
                <Section isAuto>
                  <div>
                    <ChooseRecepients
                      recipients={selected}
                      onChange={setSelected}
                      data={page.recipients}
                      isActive={play}
                    />
                    <div className="text-center mt-5">
                      <Button
                        disabled={!(selected.length > 0)}
                        onClick={onNext}
                        variant="dark"
                      >
                        Next
                      </Button>
                    </div>
                  </div>
                </Section>
              )}
            </SwiperSlide>
            <SwiperSlide>
              {({ isActive, isPrev, isNext }) => (
                <Section isAuto>
                  <div>
                    <ChooseEvents
                      recipients={selected}
                      onChange={setSelected}
                      onRemove={setSelected}
                      data={page}
                      isActive={play}
                    />
                    <div className="d-flex align-items-center justify-content-center mt-5">
                      <Button onClick={onPrev} variant="transparent">
                        Back
                      </Button>
                      <Button
                        disabled={checkEventsValidation()}
                        onClick={onNext}
                        variant="dark"
                      >
                        Next
                      </Button>
                    </div>
                  </div>
                </Section>
              )}
            </SwiperSlide>
            <SwiperSlide>
              {({ isActive, isPrev, isNext }) => (
                <Section isAuto>
                  <div>
                    <ChooseGifts
                      recipients={selected}
                      onChange={setSelected}
                      onRemove={setSelected}
                      data={page}
                      isActive={isActive}
                    />
                    <div className="d-flex align-items-center justify-content-center mt-5">
                      <Button onClick={onPrev} variant="transparent">
                        Back
                      </Button>
                      <Button onClick={onNext} variant="dark">
                        Next
                      </Button>
                    </div>
                  </div>
                </Section>
              )}
            </SwiperSlide>
            <SwiperSlide>
              {({ isActive, isPrev, isNext }) => (
                <div>
                  <Section isAuto>
                    <div style={{ display: "flex", flexDirection: "column" }}>
                      <h2
                        className={`${typographyStyles.titleLarge} mw-600 mx-auto text-center mb-0`}
                      >
                        {ThanksSignIn}
                      </h2>
                      <div className="d-flex align-items-center justify-content-center">
                        <Button
                          as="link"
                          link="/"
                          variant="dark"
                          className="mt-5"
                        >
                          Back to Home
                        </Button>
                      </div>
                    </div>
                  </Section>
                </div>
              )}
            </SwiperSlide>
          </Swiper>
        </ScrollBarWrapper>
        <Progress
          isActive={isActiveProgress}
          value={Math.floor((100 / 3) * step)}
        />
      </Layout>
    </>
  );
};

export default GetStarted;
