import { useContext } from "react";
import styles from "./sidebar.module.scss";
import appConfig from "../../configs/appConfig";
import Link from "next/link";
import Icon from "../Icon";
import { useRouter } from "next/router";
import { Context } from "../../context/context";
import ScrollBarWrapper from "../../components/ScrollbarWrapper";
import Button from "../ui/Button";

const Sidebar = ({ isWhite }) => {
  const router = useRouter();
  const {
    lang: { Addnewtheloveone },
  } = useContext(Context);

  const isActive = (link) => {
    return router.pathname == link;
  };

  return (
    <div className={`${styles.sidebar} ${isWhite ? "white" : ""}`}>
      <div className={`${styles.sidebarLogo}`}>
        <Link href="/">
          <a href="/">{appConfig.projectLogo}</a>
        </Link>
      </div>
      <div className={`${styles.sidebarNavigation}`}>
        <ScrollBarWrapper>
          {appConfig.dashboardNavigation.map((item, i) => (
            <Link key={`in-${i}`} href={item.link}>
              <a className={`${styles.sidebarLink} ${isActive(item.link) ? "active" : ""}`}>
                <span>
                  <Icon variant={item.icon} />
                  {item.name}
                </span>
              </a>
            </Link>
          ))}
        </ScrollBarWrapper>
      </div>
      <div className={`${styles.sidebarAdditional}`}>
        <div className={`${styles.sidebarButton}`}>
          <Link href="/dashboard/add-recipient">
            <Button className={`uploadPlus`} variant="radial-primary">
              <Icon variant="plus" />
            </Button>
          </Link>
          <span dangerouslySetInnerHTML={{ __html: Addnewtheloveone }}></span>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
