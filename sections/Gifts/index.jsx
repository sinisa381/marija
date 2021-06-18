import { useContext, useState } from "react";
import { Container, Row, Col } from "react-bootstrap";
import styles from "./gifts.module.scss";
import typographyStyles from "../../styles/global/typography.module.scss";
import presetsStyles from "../../styles/global/presets.module.scss";
import { BlockGiftD } from "../../components/Block";
import { filterIt } from "../../utils";
import Icon from "../../components/Icon";
import SearchInput from "../../components/ui/Search";
import { Context } from "../../context/context";
import Select, { components } from "react-select";
import { customSingleValue, scrollBar } from "../../components/ui/Helpers/UiComponents";

const Gifts = (props) => {
  const data = props.data;
  const {
    lang: { Search, Favorites, Age, Event, Recipient },
  } = useContext(Context);
  const [isFavorites, setIsFavorites] = useState(false);
  const { recipientsList, age } = data;
  const [recipientF, setRecipientF] = useState(null);
  const [eventF, setEventF] = useState(null);
  const [searchF, setSearchF] = useState(null);

  const DropdownIndicator = (props) => {
    return (
      components.DropdownIndicator && (
        <components.DropdownIndicator {...props}>
          <Icon variant="arrow-triangle-down" />
        </components.DropdownIndicator>
      )
    );
  };
  const events = data.categories.map((category) => ({ label: category.name, value: category.name }));
  const renderGifts = () => {
    let filtered = [...data.list];

    if (eventF) filtered = filtered.filter((value) => filterIt(value.product_categories, eventF, "name").length > 0);

    if (searchF) filtered = filtered.filter((value) => value.name.toLowerCase().indexOf(searchF.toLowerCase()) != -1);

    return filtered.map((gift, i) => (
      <Col key={`coid-${i}`} className="mb-g" sm={6} md={6} xl={4}>
        <BlockGiftD data={gift} variant="small" onClick={() => {}} />
      </Col>
    ));
  };

  return (
    <div className={`${styles.gifts}`}>
      <Container fluid>
        <Row className="mb-5">
          <Col lg={4}>
            <SearchInput onChange={(e) => setSearchF(e)} placeholder={Search} />
          </Col>
          <Col lg={3} className="d-flex align-items-end">
            <Select
              onChange={(e) => setRecipientF(e.value)}
              className={`${presetsStyles.selectLight} link w-100`}
              classNamePrefix={"acr-select"}
              placeholder={Recipient}
              options={recipientsList}
              components={{
                SingleValue: customSingleValue,
                MenuList: scrollBar,
                DropdownIndicator,
              }}
            />
          </Col>
          <Col lg={3} className="d-flex align-items-end">
            <Select
              onChange={(e) => setEventF(e.value)}
              className={`${presetsStyles.selectLight} link w-100`}
              classNamePrefix={"acr-select"}
              placeholder={Event}
              options={events}
              components={{
                SingleValue: customSingleValue,
                MenuList: scrollBar,
                DropdownIndicator,
              }}
            />
          </Col>
          <Col lg={2} className="d-flex align-items-end pb-2 justify-content-center justify-content-lg-end">
            <div className={`${styles.favorites} ${isFavorites ? "active" : ""} link`} onClick={() => setIsFavorites(!isFavorites)}>
              <Icon variant="heart" />
              <span className={`${typographyStyles.textRegularMd} ${typographyStyles.c1}`}>{Favorites}</span>
            </div>
          </Col>
        </Row>
        <Row>{renderGifts()}</Row>
      </Container>
    </div>
  );
};

export default Gifts;
