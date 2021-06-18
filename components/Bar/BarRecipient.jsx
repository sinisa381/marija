import { useContext } from "react"
import styles from './bar.module.scss'
import Icon from "../Icon"
import { Context } from "../../context/context"
import presetsStyles from "../../styles/global/presets.module.scss"
import typographyStyles from "../../styles/global/typography.module.scss"
import { Container, Row, Col } from "react-bootstrap"

const BarRecipient = ({ data, className }) => {

  const { lang: { seedetails, Nogiftselected } } = useContext(Context)

  return (
    <div className={`${styles.barRecipient} ${className ? className : ""}`}>
      <Container fluid className="p-0">
        <Row>
          <Col md={5} className="d-flex align-items-center">
            <div>
              <div><span className={`${typographyStyles.textMedium}`}>{data.name}</span></div>
              <div><span className={`${typographyStyles.textLightMd}`}>{data.relation}</span></div>
            </div>
          </Col>
          <Col md={7}>
            <div className={`${styles.detailsRow}`}>
              <div>
                <div>
                  {data.gifts && <span className={`${typographyStyles.textRegularMd}`}>{data.gifts[0].name}</span>}
                </div>
                <div>
                  {!data.gifts && <span className={`${typographyStyles.textLightMd}`}>{Nogiftselected}</span>}
                  {data.gifts && <span className={`${typographyStyles.textLightMd}`}>{seedetails}</span>}
                </div>
              </div>
              <div className={`${styles.icon}`}><Icon variant={`${data.gifts ? "arrow-right" : "shoping-box"}`}/></div>
            </div>
          </Col>
        </Row>
      </Container>
    </div>
  )
}

export default BarRecipient;
