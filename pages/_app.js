import { useReducer, useState, useEffect } from "react";
import { Context } from "../context/context";
import AppProvider from "../context/AppContext";
import reducerApp from "../context/reducerApp";
import appConfig from "../configs/appConfig";
import languages from "../configs/languages";
import Router, { useRouter } from "next/router";
import dynamic from "next/dynamic";
import PageTransition from "../components/PageTransition";
import { fetchAuth } from "../lib/fetchJson";
import { TransitionGroup, CSSTransition, SwitchTransition } from "react-transition-group";
import useUser from "../lib/useUser";
import Icon from "../components/Icon";
import Loader from "../components/Loader";

import "../styles/main.scss";
import "swiper/swiper.scss";
import "swiper/components/lazy/lazy.scss";
import "react-datepicker/dist/react-datepicker.min.css";
import fetcher from "../lib/fetchJson";

export default function App({ Component, pageProps }) {
  const [lang, setLang] = useState(languages[appConfig.lang]);
  const router = useRouter();
  // const AnimatedCursor = dynamic(() => import("../utils/react-animated-cursor"), {
  //   ssr: false,
  // });
  const [isLoader, setIsLoader] = useState(true);

  const [app, dispatchApp] = useReducer(reducerApp, {
    isLoading: false,
    nextPage: router.asPath,
    selectedRecepients: [],
    selectedEvents: [],
  });

  const [user, setUser] = useState(null);
  const [userError, setUserError] = useState(null);
  const [recipients, setRecipients] = useState([]);

  useEffect(() => {
    if (isNeedAuth()) {
      if (userError) {
        router.push("/signin");
        return;
      }
      if (!user) return;
      if (!user?.auth_key) {
        router.push("/signin");
        return;
      }
    }
  }, [user, userError]);

  useEffect(() => {
    if (router.pathname.indexOf("/dashboard") != -1) {
      setTimeout(() => {
        setIsLoader(false);
      }, 1200);
    } else {
      setIsLoader(true);
    }

    if (isNeedAuth()) getUser();
  }, [router.pathname]);

  useEffect(() => {
    const start = (e) => {
      dispatchApp({ type: "SET_LOADING", data: { isLoading: true, nextPage: e } });
    };
    const end = (e) => {
      dispatchApp({ type: "SET_LOADING", data: { isLoading: false, nextPage: e } });
    };
    Router.events.on("routeChangeStart", start);
    Router.events.on("routeChangeComplete", end);
    Router.events.on("routeChangeError", end);

    return () => {
      Router.events.off("routeChangeStart", start);
      Router.events.off("routeChangeComplete", end);
      Router.events.off("routeChangeError", end);
    };
  }, []);

  const isNeedAuth = () => {
    return router.pathname.indexOf("/dashboard") != -1;
  };

  const getUser = async () => {
    const userData = await fetcher(appConfig.apis.user);
    setUserError(userData.error);
    setUser(userData.user);
  };
  //////////////////////////////////////////////////////

  const userId = user?.id;

  const deleteRecipientEvent = (id, slug) => {
    fetch(`https://thoughtful-flower-api.herokuapp.com/api/v1/users/${userId}/recipients/${slug}/recipient_events/${id}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
        "Content-Type": "application/json",
        mode: "no-cors",
      },
    })
      .then((response) => console.log(response))
      .then((data) => getRecipients())
      .catch((err) => console.error(err));
  };

  const getRecipients = () => {
    fetchAuth(`${appConfig.apis.recipients}/${userId}/recipients`)
      .then((response) => response.json())
      .then((dataRes) => {
        setRecipients(dataRes);
        setIsLoader(false);
      });
  };
  const createRecipientEvent = (id) => {
    const userId = recipients.find((id) => id === id).user_id;
    fetch(`https://thoughtful-flower-api.herokuapp.com/api/v1/users/${userId}/recipients/${id}/recipient_events`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        recipient_event: { event: new Date(), event_name: "", event_type: "", user_id: userId, recipient_id: id },
      }),
    })
      .then((response) => response.json())
      .then((result) => getRecipients())
      .catch((err) => console.error(error));
  };

  const saveRecipientEvents = (events, slug) => {
    Promise.all(
      events.map((ev) =>
        fetch(`https://thoughtful-flower-api.herokuapp.com/api/v1/users/${userId}/recipients/${slug}/recipient_events/${ev.id}`, {
          method: "PUT",
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            recipient_event: {
              event_name: ev.event_name,
              user_id: userId,
              recipient_id: slug,
              id: ev.id,
              event: ev.event,
            },
          }),
        }),
      ),
    )
      .then((responses) => Promise.all(responses.map((response) => response.json())))
      .then((result) => getRecipients())
      .catch((err) => console.error(err));
  };
  useEffect(() => {
    if (user?.id) {
      setIsLoader(true);
      getRecipients();
    }
    return () => {
      setIsLoader(false);
    };
  }, [userId]);

  return (
    <AppProvider data={{ user }}>
      <Context.Provider value={{ app, dispatchApp, lang, user, deleteRecipientEvent, createRecipientEvent, saveRecipientEvents, recipients, isLoader }}>
        {isLoader && <PageTransition isLoading={app.isLoading} />}
        {/* <AnimatedCursor innerSize={8} outerSize={8} color="21, 21, 21" outerAlpha={0.2} innerScale={0.7} outerScale={5} /> */}
        <SwitchTransition mode="out-in">
          <CSSTransition key={router.pathname} classNames="page" timeout={appConfig.speed}>
            {isNeedAuth() ? !user?.auth_key ? <Loader /> : <Component {...pageProps} path={router.pathname} /> : <Component {...pageProps} path={router.pathname} />}
          </CSSTransition>
        </SwitchTransition>
      </Context.Provider>
    </AppProvider>
  );
}
