import { useEffect, useState, useRef } from "react"
import { Container, Row, Col } from "react-bootstrap"
import styles from './orders.module.scss'
import typographyStyles from "../../styles/global/typography.module.scss"
import { BlockOrder } from "../../components/Block"
import { filterIt } from "../../utils"
import Icon from "../../components/Icon"

const Orders = ({ data, isActive }) => {

  return <div className={`${styles.orders}`}>
    <Container fluid>
      <Row>
        {data.list.map((gift, i) => (
          <Col key={`coi-${i}`} className="mb-g" sm={12} md={6} xl={4}>
            <BlockOrder index={i} data={gift} variant="small" onClick={() => {}}/>
          </Col>
        ))}
      </Row>
    </Container>
  </div>
}

export default Orders;
