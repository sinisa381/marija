import typographyStyles from "../../styles/global/typography.module.scss"
import styles from './block.module.scss'
import Icon from "../Icon"

const BlockGift = ({ data, isSelected, onClick, className, variant }) => {

  return (
    <>
      <div className={`${styles.blockGift} ${variant ? variant : ""} ${className ? className : ""} ${isSelected ? "selected" : ""} link`}>
        <div className={`${styles.blockGiftImg}`} style={{ backgroundImage: `url(/img/${data.img})` }}></div>
        <div className={`${styles.blockGiftDescription}`}>
          <div><span className={`${typographyStyles.titleBaseMedium}`}>{data.name}</span></div>
          <div><span className={`${typographyStyles.textLightMd}`}>{data.tags.map((tag, i) => (`${tag}${i < data.tags.length-1 ? ", " : ""}`))}</span></div>
          <div className={`${styles.blockGiftPrice}`}>
            <span className={`${typographyStyles.titleBaseMedium}`}>{data.price}</span>
            <div onClick={onClick} className={`${styles.button}`}><Icon variant="basket" /></div>
          </div>
        </div>
      </div>
    </>
  )
}

export default BlockGift;
