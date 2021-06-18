import { useContext, useState, useEffect, useRef } from "react"
import { Container, Row, Col, Form } from "react-bootstrap"
import styles from './signin.module.scss'
import typographyStyles from "../../styles/global/typography.module.scss"
import presetsStyles from "../../styles/global/presets.module.scss"
import { filterIt } from "../../utils"
import Icon from "../../components/Icon"
import Input from "../../components/ui/Input"
import Button from "../../components/ui/Button"
import { Context } from "../../context/context"
import appConfig from "../../configs/appConfig"
import { useRouter } from "next/router"

const SignIn = ({ data, isActive }) => {

  const { lang: { Email, Password, Signin, Noaccount, Signup } } = useContext(Context)
  const [isProcess, setIsProcess] = useState(false)
  const router = useRouter()
  const [error, setError] = useState(null)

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
        fields[key] = value
      })

      json = fields

      fetch(appConfig.apis.login, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json;charset=utf-8'
        },
        body: JSON.stringify(json)
      }).then(response => response.json())
        .then(result => {
          setIsProcess(false)
          if(result?.auth_key){
            localStorage.setItem('token', result.auth_key)
            router.push("/dashboard")
          }else{
            if(result.error) setError(result.error)
          }
        })
    }
  }

  return <div className={`${styles.signin}`}>
    <div className={`${styles.signinInner}`}>
      <div className="text-center mb-2"><span className={`${typographyStyles.titleBaseMedium}`}>{data.title}</span></div>
      <div className="text-center mb-5"><span className={`${typographyStyles.textRegularMd}`}>{data.description}</span></div>
      <form name="signinForm" onSubmit={onSubmit}>
        <Container className="p-0" fluid>
          <Row>
            <Col md={12}>
              <Input className="mb-4" variant="dashboard" type="email" name="email" placeholder={Email} required />
            </Col>
            <Col md={12}>
              <Input className="mb-5" variant="dashboard" type="password" name="password" placeholder={Password} required />
            </Col>
            <Col className="pt-3">
              <Button disabled={isProcess} type="submit" className="w-100" variant="dark">{Signin} {isProcess && <span className={`ml-4`}><Icon className={`loader`} variant="loader" /></span>}</Button>
            </Col>
            <Col md={12} className="text-center mt-4">
              {error && <div className="text-center mt-1 mb-3"><div className={`${presetsStyles.error}`}>{error}</div></div>}
              <span className={`${typographyStyles.textRegularMed} mr-3`}>{Noaccount}?</span><Button link="/signup" as="link" variant="link-primary">{Signup}</Button>
            </Col>
          </Row>
        </Container>
      </form>
    </div>
  </div>
}

export default SignIn;
