import { useContext, useState, useRef } from "react"
import { Container, Row, Col, Form } from "react-bootstrap"
import styles from './settings.module.scss'
import typographyStyles from "../../styles/global/typography.module.scss"
import { filterIt } from "../../utils"
import Icon from "../../components/Icon"
import Input from "../../components/ui/Input"
import Button from "../../components/ui/Button"
import { Context } from "../../context/context"

const Settings = ({ data, isActive }) => {


  const { lang: { SaveChanges, Cancel, Changepassword, Notification, Emailsubscribtion, OldPassword, NewPassword, RepeatNewPassword } } = useContext(Context)
  const [isProcess, setIsProcess] = useState(false)
  const form = useRef(null)

  const onSubmit = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsProcess(true)

    if (e.target.querySelectorAll(".not-valid").length > 0) {
      setIsProcess(false)
    } else {
      const formData = new FormData(e.target)
      let json = {
        user: {}
      }
      let fields = {}

      formData.forEach((value, key) => {
        key == "lastName" ? fields["name"] += ` ${value}` : fields[key] = value
      })

      json.user = fields

      console.log(json)

      fetch(appConfig.apis.signup, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json;charset=utf-8'
        },
        body: JSON.stringify(json)
      }).then(response => response.json())
        .then(result => {
          setIsProcess(false)
          console.log(result)
        })
    }
  }

  return <div className={`${styles.settings}`}>
    <form name="settingsForm" onSubmit={onSubmit} ref={form}>
      <Container className="mob-plr-0" fluid>
        <Row>
          <Col md={12}>
            <Container fluid className="p-0">
              <Row className="mb-g">
                <Col md={4} className="pt-3 pb-4 pb-md-0">
                  <span className={`${typographyStyles.textRegular}`}>{Changepassword}</span>
                </Col>
                <Col md={4}>
                  <Input className="mb-5" variant="dashboard" type="password" name="password" placeholder={OldPassword} required />
                  <Input className="mb-5" variant="dashboard" type="password" name="password" placeholder={NewPassword} required />
                  <Input className="mb-5" variant="dashboard" type="password" name="password" placeholder={RepeatNewPassword} required />
                </Col>
              </Row>
              <Row className="mb-g">
                <Col className="pb-4 pb-md-0" md={4}>
                  <span className={`${typographyStyles.textRegular}`}>{Notification}</span>
                </Col>
                <Col md={8}>
                  <Form.Check
                    className={`custom-checkbox-light light mb-4`}
                    value={"card"}
                    custom
                    onChange={(e) => { }}
                    type="checkbox"
                    name="notify-events"
                    id="notify-events"
                    label={data.field1}
                  />
                  <Form.Check
                    className={`custom-checkbox-light light mb-4`}
                    value={"card"}
                    custom
                    onChange={(e) => { }}
                    type="checkbox"
                    name="notify-myevents"
                    id="notify-myevents"
                    label={data.field2}
                  />
                  <Form.Check
                    className={`custom-checkbox-light light mb-4`}
                    value={"card"}
                    custom
                    onChange={(e) => { }}
                    type="checkbox"
                    name="notify-updates"
                    id="notify-updates"
                    label={data.field3}
                  />
                </Col>
              </Row>
              <Row className="mb-g">
                <Col className="pb-4 pb-md-0" md={4}>
                  <span className={`${typographyStyles.textRegular}`}>{Emailsubscribtion}</span>
                </Col>
                <Col md={8}>
                  <Form.Check
                    className={`custom-checkbox-light light mb-4`}
                    value={"card"}
                    custom
                    onChange={(e) => { }}
                    type="checkbox"
                    name="send-events"
                    id="send-events"
                    label={data.field4}
                  />
                  <Form.Check
                    className={`custom-checkbox-light light mb-4`}
                    value={"card"}
                    custom
                    onChange={(e) => { }}
                    type="checkbox"
                    name="send-myevents"
                    id="send-myevents"
                    label={data.field5}
                  />
                  <Form.Check
                    className={`custom-checkbox-light light mb-4`}
                    value={"card"}
                    custom
                    onChange={(e) => { }}
                    type="checkbox"
                    name="send-updates"
                    id="send-updates"
                    label={data.field6}
                  />
                </Col>
              </Row>
              <div className="d-flex align-items-center justify-content-end mt-5 mb-5"><Button onClick={(e) => { e.preventDefault(); }} variant="transparent">{Cancel}</Button><Button type="submit" className="pl-4 pr-4 pl-md-5 pr-md-5" disabled={isProcess} variant="rounded-primary-small"><span>{SaveChanges}</span> {isProcess && <span className={`ml-4`}><Icon className={`loader`} variant="loader" /></span>}</Button></div>
            </Container>
          </Col>
        </Row>
      </Container>
    </form>
  </div>
}

export default Settings;
