import { useContext, useState } from "react";
import styles from "./accountMenu.module.scss";
import appConfig from "../../configs/appConfig";
import Overlay from "../../components/Overlay";
import Button from "../ui/Button";
import { Context } from "../../context/context";
import Icon from "../Icon";
import { useRouter } from "next/router";

const AccountMenu = () => {
  const {
    lang: { Settings, FAQ, LogOut },
  } = useContext(Context);
  const [isOpen, setIsOpen] = useState(false);
  const router = useRouter();

  const onLogOut = () => {
    setIsOpen(false);

    fetch(appConfig.apis.logout, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    })
      .then((response) => response)
      .then((result) => {
        router.push("/signin");
      });
  };

  return (
    <div className={`${styles.accountMenu}`}>
      <img onClick={() => setIsOpen(!isOpen)} src={`/img/avatar.svg`} alt="" />
      <Overlay
        style={{ bottom: "10px" }}
        onHide={() => setIsOpen(false)}
        open={isOpen}
      >
        <div className="mb-4">
          <Button
            onClick={() => setIsOpen(false)}
            link="/dashboard/settings"
            as="link"
            variant="link-header"
          >
            <div className="link-icon">
              <Icon variant="settings" />
            </div>
            {Settings}
          </Button>
        </div>
        <div className="mb-4">
          <Button
            onClick={() => setIsOpen(false)}
            link="/dashboard/faq"
            as="link"
            className="md"
            variant="link-header"
          >
            <div className="link-icon">
              <Icon variant="help" />
            </div>
            {FAQ}
          </Button>
        </div>
        {/* <div><Button onClick={onLogOut} className="sm" variant="link-header"><div className="link-icon"><Icon variant="logout" /></div>{LogOut}</Button></div> */}
      </Overlay>
    </div>
  );
};

export default AccountMenu;
