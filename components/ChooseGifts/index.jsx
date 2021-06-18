import { useEffect, useState, useRef } from "react"
import { Container, Row, Col } from "react-bootstrap"
import styles from './chooseGifts.module.scss'
import typographyStyles from "../../styles/global/typography.module.scss"
import { BlockGift } from "../Block"
import { filterIt } from "../../utils"
import Icon from "../Icon"
import { Swiper, SwiperSlide } from "swiper/react"

const ChooseGifts = ({ data, isActive, onChange, recipients, onRemove }) => {

  const [selected, setSelected] = useState(recipients.map((elm) => ({...elm, gifts:elm.events.map((evt)=>({id:evt, list: []}))})))
  const [selectedEvent, setSelectedEvent] = useState(recipients.map((elm) => ({id: elm.id, activeTab:elm.events[0]})))
  const swiper = useRef(null)

  useEffect(() => {
    setSelected(recipients.map((elm) => ({...elm, gifts: elm.gifts ? elm.gifts : elm.events.map((evt)=>({id:evt, list: []}))})))
    setSelectedEvent((selectedEvent) => {
      return recipients.map((elm) => {
        return {id: elm.id, activeTab:filterIt(selectedEvent, elm.id, "id")[0]?.activeTab ? filterIt(selectedEvent, elm.id, "id")[0]?.activeTab : 0}
      })
    })
  }, [recipients])

  useEffect(() => {
    setSelectedEvent(recipients.map((elm) => ({id: elm.id, activeTab:elm.events[0]})))
  }, [isActive])

  const options = {
    slidesPerView: 3.5,
    spaceBetween: 30,
    loop: false,
    autoplay: {
      delay: 5000,
      disableOnInteraction: false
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
        spaceBetween: 30
      },
      1500: {
        slidesPerView: 3.5,
        spaceBetween: 30
      },
      2000: {
        slidesPerView: 4.5,
        spaceBetween: 30
      },
    }
  }

  const getIsActiveTab = (id, event) => {
    const e = filterIt(selectedEvent, id, "id")[0];
    if(e && e.activeTab == event) {
      return true
    }else {
      return false
    }
  }

  const onClickTab = (id, event) => {
    setSelectedEvent((selectedEvent) => selectedEvent.map((selected)=>(selected.id == id ? {...selected, activeTab: event} : selected)))
  }

  const onClickBuy = (id, event, gift) => {

    const list = selected.map((item) => {
      if (item.id == id) {
        return { ...item, gifts: item.gifts.map((gf)=>(gf.id == event ? {...gf, list: [...gf.list, gift]} : gf))}
      } else {
        return item
      }
    })

    if (onChange) onChange(list)
  }

  const getIsGifts = (id, event) => {
    const gifts = filterIt(selected, id, "id")[0].gifts;
    const giftsList = filterIt(gifts, event, "id")[0]?.list;
    if(giftsList?.length > 0) return true
    return false
  }

  return <div className={`${styles.chooseGifts}`}>
    <Container fluid className="p-0">
      <Row>
        <Col>
          <div className="text-center">
            <h3 className={`mb-4`}>{data.gifts.title}</h3>
            <p className={`${typographyStyles.textLight}`}>{data.gifts.description}</p>
          </div>
        </Col>
      </Row>
      {recipients?.map((item, i) => (
        <Row className="mt-5" key={`ri-${i}`}>
          <Col className="mb-g" lg={2} md={4} sm={12}>
            <div className={`${styles.giftRow} mb-5`}>
              <div><span className={`${typographyStyles.titleBaseMedium}`}>{data.recipients.list[item.id].name}</span></div>
            </div>
            <div>
              {item?.events?.map((event, x)=>(
                <div onClick={()=>onClickTab(item.id, event)} className={`${styles.giftEvent} ${getIsActiveTab(item.id, event) ? "active" : ""} link`} key={`re-${i}-${x}`}><span>{data.events.list[event].name}</span>{getIsGifts(item.id, event) && <span className={`ml-3 ${typographyStyles.textSmallPrimary}`}><Icon variant="check"/></span>}</div>
              ))}
            </div>
          </Col>
          <Col className="mb-g" lg={10} md={8} sm={12} key={`ri-${i}`}>
            <Container fluid className="p-0">
              <Row>
                <Col className="mb-g" md={12}>
                  <Swiper {...options} onSwiper={(sw) => swiper.current = sw} pagination={{ "clickable": true }} className="swiper-base">
                    {data.gifts.list.map((gift, z) => (
                      <SwiperSlide key={`rei-${i}-${z}`}>
                        <BlockGift data={gift} variant="small" onClick={() => onClickBuy(item.id, filterIt(selectedEvent, item.id, "id")[0].activeTab, z)} isSelected={filterIt(selected, item.id, "id")[0]?.events.indexOf(z) != -1}/>
                       </SwiperSlide>
                    ))}
                  </Swiper>
                </Col>
              </Row>
            </Container>
          </Col>
        </Row>
      ))}
    </Container>

  </div>
}

export default ChooseGifts;
