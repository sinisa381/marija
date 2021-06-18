import { useContext, useState } from "react"
import { Container, Row, Col, Form } from "react-bootstrap"
import styles from './paymentMethod.module.scss'
import typographyStyles from "../../styles/global/typography.module.scss"
import presetsStyles from "../../styles/global/presets.module.scss"
import { filterIt } from "../../utils"
import { Context } from "../../context/context"
import Input from "../../components/ui/Input"

const PaymentMethod = ({ data, isActive }) => {

  const { lang: { Card, Paypal } } = useContext(Context)
  const [method, seMethod] = useState("card")

  const onExpireChange = (e) => {
    e.target.value = e.target.value.replace(
      /^([1-9]\/|[2-9])$/g, '0$1/'
    ).replace(
      /^(0[1-9]|1[0-2])$/g, '$1/'
    ).replace(
      /^1([3-9])$/g, '01/$1'
    ).replace(
      /^0\/|0+$/g, '0'
    ).replace(
      /[^\d|^\/]*/g, ''
    ).replace(
      /\/\//g, '/'
    );
  }

  return <div className={`${styles.paymentMethod}`}>
    <Container fluid>
      <Row className="mb-5">
        <Col md={12} className="mb-g">
          <Form.Check
            className={`custom-checkbox-light light mb-3 mb-md-0 ${method == "card" ? "active" : ""}`}
            value={"card"}
            custom
            defaultChecked={true}
            onChange={(e) => { seMethod(e.target.value) }}
            type="radio"
            id={`method-card`}
            name="payment-method"
            label={Card}
          />
          <div className={`${styles.paymentCard} ${method == "card" ? "active" : ""} mt-5 ml-0 ml-lg-5`}>
            <Container fluid className="pl-0 pr-0 pr-md-3 pl-md-3 mb-4">
              <Row>
                <Col md={8}>
                  <Input variant="dashboard-card" maxLength="16" name="card-number" type="text" placeholder="Cardnumber" required />
                </Col>
              </Row>
              <Row>
                <Col md={5}>
                  <Input variant="dashboard-card" name="cardName" type="text" className="mt-4" placeholder="Cardholder Name" required />
                </Col>
                <Col md={3}>
                  <Input onChange={onExpireChange} pattern="(?:0[1-9]|1[0-2])/[0-9]{2}" maxLength="5" variant="dashboard-card" name="expiry" type="text" className="mt-4" placeholder="Expiry" required />
                </Col>
                <Col md={1}>
                </Col>
                <Col md={3}>
                  <Input variant="dashboard-card" maxLength="3" name="cvv" type="text" className="mt-4" placeholder="CVV" required />
                </Col>
              </Row>
            </Container>
          </div>
          <div className={`${styles.paymentCards} ${method == "card" ? "active" : ""} ml-0 ml-lg-5 mt-4`}>
            <img className={`${styles.paymentImg}`} src="/img/visa.svg" alt="" />
            <img className={`${styles.paymentImg} ml-4`} src="/img/mastercard.svg" alt="" />
          </div>
        </Col>
        <Col md={12}>
          <Form.Check
            className={`custom-checkbox-light light mb-3 mb-md-0 ${method == "paypal" ? "active" : ""}`}
            value={"paypal"}
            custom
            defaultChecked={false}
            onChange={(e) => { seMethod(e.target.value) }}
            type="radio"
            id={`method-paypall`}
            name="payment-method"
            label={Paypal}
          />
        </Col>
      </Row>
    </Container>
  </div>
}

export default PaymentMethod;
