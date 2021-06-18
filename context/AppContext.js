import React, { useState, useEffect, useCallback } from "react";
import appConfig from "../configs/appConfig";
import { fetchAuth } from "../lib/fetchJson";

export const Context = React.createContext();
const AppProvider = ({ children, data }) => {
  const userId = data?.user?.id;
  const [recipients, setRecipients] = useState([]);
  const [loading, setLoading] = useState(false);
  const addRecipient = useCallback(() => {
    setRecipients((prev) => [...prev, recipient]);
  }, []);

  const deleteRecipientEvent = (id, slug) => {
    fetch(`https://thoughtful-flower-api.herokuapp.com/api/v1/users/${userId}/recipients/${recipients[slug].id}/recipient_events/${id}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
        "Content-Type": "application/json",
        mode: "no-cors",
      },
    })
      .then((response) => response)
      .then((data) => getRecipients())
      .catch((err) => console.error(err));
  };

  const getRecipients = () => {
    fetchAuth(`${appConfig.apis.recipients}/${userId}/recipients`)
      .then((response) => response.json())
      .then((dataRes) => {
        setRecipients(dataRes);
        setLoading(false);
      });
  };

  const saveRecipientEvents = (events, slug) => {
    Promise.all(
      events.map((ev) =>
        fetch(`https://thoughtful-flower-api.herokuapp.com/api/v1/users/${userId}/recipients/${recipients[slug].id}/recipient_events/${ev.id}`, {
          method: "PUT",
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            recipient_event: {
              event_name: ev.event_name,
              user_id: userId,
              recipient_id: recipients[slug].id,
              id: ev.id,
              event: ev.event,
            },
          }),
        }),
      ),
    )
      .then((responses) => Promise.all(responses.map((response) => response.json())))
      .then((result) => {
        getRecipients();
      })
      .catch((err) => console.error(err));
  };
  useEffect(() => {
    if (data?.user?.id) {
      setLoading(true);
      getRecipients();
    }
    return () => {
      setLoading(false);
    };
  }, [userId]);
  return <Context.Provider value={{ user: data.user, recipients, loading, addRecipient, deleteRecipientEvent, saveRecipientEvents }}>{children}</Context.Provider>;
};

export default AppProvider;
