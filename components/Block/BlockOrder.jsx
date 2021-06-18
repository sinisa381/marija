import { useContext, useState } from "react"
import typographyStyles from "../../styles/global/typography.module.scss"
import styles from './block.module.scss'
import { Context } from "../../context/context"
import Icon from "../Icon"
import Button from "../../components/ui/Button"
import Overlay from "../Overlay"
import { Form } from "react-bootstrap"
import { useRouter } from 'next/router'

const BlockGift = ({ data, isSelected, onClick, className, variant, index }) => {

  const { lang: { forT, Pay, Edit, editDescription, Continue, Selectnewgift, Editrecipientinformation, Editeventinformation } } = useContext(Context)
  const [isOpenEdit, setIsOpenEdit] = useState(false)
  const [editOption, setEditOption] = useState(null)
  const router = useRouter()

  const onEdit = () => {
    if(editOption == "1") router.push("/dashboard/gift")
    if(editOption == "2") router.push("/dashboard/edit-recipient")
    if(editOption == "3") router.push("/dashboard/edit-events")
  }

  return (
    <>
      <div className={`${styles.blockOrder} ${variant ? variant : ""} ${className ? className : ""} ${isSelected ? "selected" : ""}`}>
        <div className={`${styles.blockOrderImg}`} style={{ backgroundImage: `url(/img/${data.img})` }}></div>
        <div className={`${styles.blockGiftDescription}`}>
          {data.events.map((event, i) => (
            <div key={`boi-${i}`} className="d-flex justify-content-between mb-3">
              <div className="d-flex align-items-center"><span>{event.date}</span></div>
              <div><span className={`${typographyStyles.textMedium}`}>{event.name}</span></div>
            </div>
          ))}
          <div className="d-flex align-items-center"><span className={`${typographyStyles.titleBaseMedium}`}>{data.name}</span><span className={`${typographyStyles.textSmallLight}`}>&nbsp;{forT}&nbsp;</span><span className={`${typographyStyles.textMediumPrimary}`}>{data.recipient}</span></div>
          <div className={`${styles.blockGiftPrice}`}>
            <span className={`${typographyStyles.textMedium}`}>{data.price}</span>
          </div>
          <div className="mt-5 d-flex align-items-center">
            <Button className="w-100" variant="rounded-primary-small"><Icon variant="card-fill" /> <span>{Pay}</span></Button>
            <div className="position-relative">
              <Button onClick={() => setIsOpenEdit(true)} className="ml-3 mr-3" variant="radial-gray-small"><Icon variant="edit-fill" /></Button>
              <Overlay position="center" style={{ bottom: "30px" }} size="md" variant="simple" onHide={() => setIsOpenEdit(false)} open={isOpenEdit}>
                <div className="text-center d-flex justify-content-center align-items-center mb-3"><Icon className="mr-3" variant="edit-fill" /><span className={`${typographyStyles.textMedium}`}>{Edit}</span></div>
                <div className="text-center mb-3"><span className={`${typographyStyles.textSmallLight} ${typographyStyles.c1}`}>{editDescription}</span></div>
                <div>
                  <Form.Check
                    className={`custom-checkbox-light small mb-3 mb-md-0}`}
                    value={"1"}
                    custom
                    onChange={(e) => { setEditOption(e.target.value) }}
                    type="radio"
                    id={`edit${index}-1`}
                    name="edit-option"
                    label={Selectnewgift}
                  />
                </div>
                <div>
                  <Form.Check
                    className={`custom-checkbox-light small mb-3 mb-md-0}`}
                    value={"2"}
                    custom
                    onChange={(e) => { setEditOption(e.target.value) }}
                    type="radio"
                    id={`edit${index}-2`}
                    name="edit-option"
                    label={Editrecipientinformation}
                  />
                </div>
                <div>
                  <Form.Check
                    className={`custom-checkbox-light small mb-3 mb-md-0}`}
                    value={"3"}
                    custom
                    onChange={(e) => { setEditOption(e.target.value) }}
                    type="radio"
                    id={`edit${index}-3`}
                    name="edit-option"
                    label={Editeventinformation}
                  />
                </div>
                <Button onClick={onEdit} className="w-100 mt-3" variant="dark">{Continue}</Button>
              </Overlay>
            </div>
            <Button variant="radial-gray-small"><Icon variant="trash-fill" /></Button>
          </div>
        </div>
      </div>
    </>
  )
}

export default BlockGift;
