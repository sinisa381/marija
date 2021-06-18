import Head from "next/head";
import { useState, useRef, useEffect } from "react";
import appConfig from "../configs/appConfig";

import Logo from "../components/Logo";
import { Layout } from "../components/Layout";
import Footer from "../components/Footer";
import { pages } from "../configs/pages/dynamic";
import { filterIt } from "../utils";
import { Swiper, SwiperSlide } from "swiper/react";
import Section from "../components/Section";
import { HeroHome } from "../components/Hero";
import About from "../components/About";
import Reviews from "../components/Reviews";

import SwiperCore, { Pagination, EffectFade } from "swiper/core";
import Mousewheel from "../utils/mousewheel/mousewheel";
import ScrollBarWrapper from "../components/ScrollbarWrapper";

import "swiper/components/effect-fade/effect-fade.min.css";

SwiperCore.use([Mousewheel, Pagination, EffectFade]);

const Home = () => {
  const page = filterIt(pages, "/", "link")[0];

  const [isActiveVertical, setIsActiveVertical] = useState(true);
  const [isActiveInner, setIsActiveInner] = useState(false);
  const [isDarkSection, setIsDarkSection] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const { speed } = appConfig;
  const disable = useRef(false);

  useEffect(() => {
    window.innerWidth > 880 ? setIsMobile(false) : setIsMobile(true);
  }, []);

  const onVerticalSlideChange = (e) => {
    if (!disable.current) {
      if (e.activeIndex == 1) {
        setTimeout(() => {
          setIsActiveInner(true);
        }, 0);
      }
      if (e.activeIndex == 0) {
        setIsActiveInner(false);
      }

      document.body.classList.add("disableEvents");
      disable.current = true;

      setTimeout(() => {
        document.body.classList.remove("disableEvents");
        disable.current = false;
      }, speed * 2);
    }
  };

  const onInnerSlideChange = (e) => {
    if (!disable.current) {
      if (e.activeIndex == 0) {
        setTimeout(() => {
          setIsActiveVertical(true);
        }, 600);
      } else {
        setIsActiveVertical(false);
      }

      e.activeIndex == 2 ? setIsDarkSection(true) : setIsDarkSection(false);

      document.body.classList.add("disableEvents");
      disable.current = true;

      setTimeout(() => {
        document.body.classList.remove("disableEvents");
        disable.current = false;
      }, speed * 2);
    }
  };

  return (
    <>
      <Head>
        <title>{appConfig.projectName}</title>
        <meta property="og:description" content={page.description}></meta>
        <meta name="description" content={page.description}></meta>
        <link rel="icon" href="/img/favicon.ico" />
      </Head>
      <Layout>
        <Logo isWhite={isDarkSection} />

        {!isMobile ? (
          <>
            <Swiper
              onSlideChange={onVerticalSlideChange}
              allowTouchMove={false}
              allowSlidePrev={isActiveVertical}
              speed={speed * 3}
              allowSlideNext={isActiveVertical}
              direction={"vertical"}
              slidesPerView={1}
              spaceBetween={0}
              mousewheel={{
                thresholdTime: 500,
                sensitivity: 0.1,
                thresholdDelta: 100,
                releaseOnEdges: true,
              }}
              pagination={{ clickable: true }}
              className="mySwiper"
            >
              <SwiperSlide>
                {({ isActive, isPrev, isNext }) => (
                  <Section>
                    <HeroHome
                      isActive={isActive}
                      isNext={isNext}
                      isPrev={isPrev}
                    />
                  </Section>
                )}
              </SwiperSlide>
              <SwiperSlide>
                <Swiper
                  onSlideChange={onInnerSlideChange}
                  allowTouchMove={false}
                  speed={speed}
                  direction={"vertical"}
                  effect="fade"
                  spaceBetween={0}
                  scrollbar={true}
                  mousewheel={{
                    thresholdTime: 500,
                    sensitivity: 0.1,
                    thresholdDelta: 100,
                    releaseOnEdges: true,
                  }}
                  pagination={{ clickable: true }}
                  className="swiper-fixed"
                >
                  <SwiperSlide>
                    {({ isActive, isPrev, isNext }) => (
                      <Section>
                        <About
                          isActive={isActive && isActiveInner}
                          isNext={isNext}
                          isPrev={isPrev}
                        />
                      </Section>
                    )}
                  </SwiperSlide>
                  <SwiperSlide>
                    {({ isActive, isPrev, isNext }) => (
                      <Section>
                        <Reviews
                          data={page}
                          isActive={isActive && isActiveInner}
                          isNext={isNext}
                          isPrev={isPrev}
                        />
                      </Section>
                    )}
                  </SwiperSlide>
                  <SwiperSlide>
                    {({ isActive, isPrev, isNext }) => (
                      <Section>
                        <Footer
                          isActive={isActive && isActiveInner}
                          data={appConfig.footer}
                          isNext={isNext}
                          isPrev={isPrev}
                        />
                      </Section>
                    )}
                  </SwiperSlide>
                </Swiper>
              </SwiperSlide>
            </Swiper>
          </>
        ) : (
          <ScrollBarWrapper>
            <Section>
              <HeroHome isActive={true} />
            </Section>
            <Section>
              <About isActive={true} />
            </Section>
            <Section>
              <Reviews data={page} isActive={true} />
            </Section>
            <Section className="m-0">
              <Footer isActive={true} data={appConfig.footer} />
            </Section>
          </ScrollBarWrapper>
        )}
      </Layout>
    </>
  );
};

export default Home;
