import { useContext, useState, useEffect, useRef } from "react"
import { Container, Row, Col, Form } from "react-bootstrap"
import styles from './gift.module.scss'
import typographyStyles from "../../styles/global/typography.module.scss"
import { filterIt } from "../../utils"
import Icon from "../../components/Icon"
import Input from "../../components/ui/Input"
import Button from "../../components/ui/Button"
import { Context } from "../../context/context"
import Select from "../../components/ui/Select"
import appConfig from "../../configs/appConfig"
import Header from "../../components/Header"

const Gift = ({ data, scroll, page, isActive }) => {

  const { lang: { Details, OrderInformation, Choosetherecipient, Choosetheevent, Add } } = useContext(Context)
  const isCanDetect = useRef(true)
  const container = useRef(null)
  const cur = useRef(0)
  const [isMobile, setIsMobile] = useState(false)
  const [favorites, setFavorites] = useState([])

  useEffect(() => {
    window.innerWidth < 1200 ? setIsMobile(true) : setIsMobile(false)
  }, [])

  useEffect(() => {

    if (scroll && !isMobile) {

      scroll.scrollbar.addListener((status) => {
        if (isCanDetect.current) {
          isCanDetect.current = false
          let element = document.elementFromPoint(600, 200)?.closest(".giftImg");
          if (element) {
            if (element.dataset.i != cur.current) {
              cur.current = element.dataset.i
              document.querySelectorAll(`.descriptionInner`).forEach((elm) => {
                console.log(elm)
                elm.classList.remove("active")
              })

              document.querySelector(`[data-d='${element.dataset.i}']`).classList.add("active")
            }
          }
          if (container) container.current.style.transform = `translateY(${status.offset.y}px)`
          const timer = setTimeout(() => {
            isCanDetect.current = true
            clearTimeout(timer);
          }, 5)
        }
      });
    }
  }, [scroll])

  return <>
    {!isMobile ?
      <div className={`${styles.gift}`}>
        <div className={`${styles.imgs}`}>
          {data.list.map((gift, i) => (
            <div data-i={i} className="giftImg" key={`gft-${i}`} style={{ backgroundImage: `url(/img/${gift.img})` }}></div>
          ))}
        </div>
        <div ref={container} className={`${styles.description}`}>
          <Header />
          {data.list.map((gift, i) => (
            <div data-d={`${i}`} className={`descriptionInner ${i == 0 ? "active" : ""}`} key={`gfi-${i}`}>
              <Container>
                <Row className="en-1">
                  <Col md={6}>
                    <span className={`${typographyStyles.titleLarge}`}>{gift.name}</span>
                  </Col>
                  <Col md={6} className="d-flex align-items-center justify-content-end">
                  <div onClick={() => setFavorites((favorites) => favorites.indexOf(i) != -1 ? favorites.filter((item)=> item != i) : [...favorites, i])} className={`link ${styles.favorite} ${favorites.indexOf(i) != -1 ? "active" : ""}`}><Icon variant="heart" /></div>
                  </Col>
                  <Col md={12}>
                    <div><span className={`${typographyStyles.textSmallLight}`}>{gift.label}</span></div>
                    <div className="mt-2 mb-2"><span className={`${typographyStyles.titleBaseMedium}`}>{gift.price}</span></div>
                    <div className="mt-5"><span className={`${typographyStyles.textRegularMed} ${typographyStyles.c2}`}>{gift.description}</span></div>
                  </Col>
                </Row>
                <Row className="mt-5">
                  <Col md={6} className="en-2">
                    <div className="mb-4"><span className={`${typographyStyles.textMedium}`}>{Details}</span></div>
                    {gift.details.map((detail, i) => (
                      <div className="mb-4" key={`di-${i}`}><span className={`${typographyStyles.textRegularMd} ${typographyStyles.c1}`}>{detail}</span></div>
                    ))}
                  </Col>
                  <Col md={6} className="en-2">
                    <div className="mb-4"><span className={`${typographyStyles.textMedium}`}>{OrderInformation}</span></div>
                    <Select
                      onChange={() => { }}
                      placeholder={Choosetherecipient}
                      options={appConfig.relations}
                      className="mb-3"
                    />
                    <Select
                      onChange={() => { }}
                      placeholder={Choosetheevent}
                      options={appConfig.events}
                    />
                  </Col>
                  <Col md={12} className="text-right en-3">
                    <Button className="mt-5" variant="rounded-primary-small"><Icon variant="shoping" /><span>{Add}</span></Button>
                  </Col>
                </Row>
              </Container>
            </div>
          ))}
        </div>
      </div>
      :
      <>
        <Header />
        <div className={`${styles.giftMobile}`}>
          <Container fluid className="p-0">
            {data.list.map((gift, i) => (
              <Row className="mb-4" key={`rt-${i}`}>
                <Col md={4}>
                  <div data-i={i} className={`${styles.giftImg}`} key={`gft-${i}`} style={{ backgroundImage: `url(/img/${gift.img})` }}></div>
                </Col>
                <Col md={8}>
                  <Container fluid className="p-0">
                    <Row className="en-1 mt-4 mt-md-0">
                      <Col>
                        <span className={`${typographyStyles.titleLarge}`}>{gift.name}</span>
                      </Col>
                      <Col className="d-flex align-items-center justify-content-end">
                        <div onClick={() => setFavorites((favorites) => favorites.indexOf(i) != -1 ? favorites.filter((item)=> item != i) : [...favorites, i])} className={`link ${styles.favorite} ${favorites.indexOf(i) != -1 ? "active" : ""}`}><Icon variant="heart" /></div>
                      </Col>
                      <Col md={12}>
                        <div><span className={`${typographyStyles.textSmallLight}`}>{gift.label}</span></div>
                        <div className="mt-2 mb-2"><span className={`${typographyStyles.titleBaseMedium}`}>{gift.price}</span></div>
                        <div className="mt-5"><span className={`${typographyStyles.textRegularMed} ${typographyStyles.c2}`}>{gift.description}</span></div>
                      </Col>
                    </Row>
                    <Row className="mt-5">
                      <Col md={6} className="en-2">
                        <div className="mb-4"><span className={`${typographyStyles.textMedium}`}>{Details}</span></div>
                        {gift.details.map((detail, i) => (
                          <div className="mb-4" key={`di-${i}`}><span className={`${typographyStyles.textRegularMd} ${typographyStyles.c1}`}>{detail}</span></div>
                        ))}
                      </Col>
                      <Col md={6} className="en-2">
                        <div className="mb-4"><span className={`${typographyStyles.textMedium}`}>{OrderInformation}</span></div>
                        <Select
                          onChange={() => { }}
                          placeholder={Choosetherecipient}
                          options={appConfig.relations}
                          className="mb-3"
                        />
                        <Select
                          onChange={() => { }}
                          placeholder={Choosetheevent}
                          options={appConfig.events}
                        />
                      </Col>
                      <Col md={12} className="text-right en-3">
                        <Button className="mt-5" variant="rounded-primary-small"><Icon variant="shoping" /><span>{Add}</span></Button>
                      </Col>
                    </Row>
                  </Container>
                </Col>
              </Row>
            ))}
          </Container>
        </div>
      </>
    }
  </>
}

export default Gift;
