import { useState } from "react";
import typographyStyles from "../../styles/global/typography.module.scss";
import styles from "./block.module.scss";
import Icon from "../Icon";
import Button from "../../components/ui/Button";

const BlockGiftD = ({ data, isSelected, onClick, className, variant }) => {
  const [isFavorite, setIsFavorite] = useState(false);

  const onClickFavorite = () => {
    setIsFavorite(!isFavorite);
  };

  return (
    <>
      <div className={`${styles.blockOrder} ${variant ? variant : ""} ${className ? className : ""} ${isSelected ? "selected" : ""}`}>
        <div className={`${styles.blockOrderImg}`} style={{ backgroundImage: `url(${data.image_ref_large})` }}>
          <Button className={`${styles.buttonFavorite} ${isFavorite ? "active" : ""}`} onClick={onClickFavorite} variant="radial-white-small">
            <Icon variant="heart" />
          </Button>
        </div>
        <div className={`${styles.blockGiftDescription}`}>
          <div>
            <div>
              <span className={`${typographyStyles.titleBaseMedium}`}>{data.name}</span>
            </div>
            <div>
              <span className={`${typographyStyles.textLightMd}`}>{data.description}</span>
            </div>
          </div>
          <div className={`${styles.blockGiftPrice}`}>
            <span className={`${typographyStyles.titleBaseMedium}`}>${data.price}</span>
            <div className={`${styles.button} link`}>
              <Icon variant="basket" />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default BlockGiftD;
