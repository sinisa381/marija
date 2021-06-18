const app = {
  lang: "eng",
  projectName: "be wather my friend",
  projectLogo: "marija colic.",
  speed: 300,
  apis: {
    user: "https://thoughtful-flower-api.herokuapp.com/api/v1/users/me",
    login: "http://thoughtful-flower-api.herokuapp.com/api/v1/login",
    logout: "http://thoughtful-flower-api.herokuapp.com/api/v1/logout",
    signup: "http://thoughtful-flower-api.herokuapp.com/api/v1/signup",
    products: "https://thoughtful-flower-api.herokuapp.com/api/v1/products",
    recipients: "https://thoughtful-flower-api.herokuapp.com/api/v1/users",
    categories: "https://thoughtful-flower-api.herokuapp.com/api/v1/categories",
  },

  footer: {
    socials: [
      {
        icon: "facebook",
        link: "https://www.facebook.com/sinisa.d.colic/",
      },
      {
        icon: "instagram",
        link: "https://www.instagram.com/sinisa820c/",
      },
      {
        icon: "twitter",
        link: "https://twitter.com/Sinisa820",
      },
    ],
    copyright: `© ${new Date().getFullYear()} Sinisa Colic`,
  },

  dashboardNavigation: [
    { name: "Your orders", icon: "shoping", link: "/dashboard" },
    { name: "Gifts", icon: "giftN", link: "/dashboard/gifts" },
    { name: "Recipients", icon: "heart", link: "/dashboard/recipients" },
    { name: "Events", icon: "calendarN", link: "/dashboard/events" },
    { name: "My information", icon: "user", link: "/dashboard/profile" },
    { name: "Payment method", icon: "card", link: "/dashboard/payment" },
  ],

  relations: [
    {
      value: "Mother",
      label: "Mother",
    },
    {
      value: "Sister",
      label: "Sister",
    },
    {
      value: "Grandmother",
      label: "Grandmother",
    },
    {
      value: "Wife",
      label: "Wife",
    },
    {
      value: "Girlfriend",
      label: "Girlfriend",
    },
    {
      value: "Friend",
      label: "Friend",
    },
    {
      value: "Daughter",
      label: "Daughter",
    },
    {
      value: "Granddaughter",
      label: "Granddaughter",
    },
    {
      value: "Niece",
      label: "Niece",
    },
  ],
  events: [
    { value: "Birthday", label: "Birthday" },
    { value: "Anniversary", label: "Anniversary" },
    { value: "Christmas", label: "Christmas" },
    { value: "Just Because", label: "Just Because" },
    { value: "Valentine’s Day", label: "Valentine’s Day" },
    { value: "Mother’s Day", label: "Mother’s Day" },
    { value: "Thanksgiving", label: "Thanksgiving" },
  ],
  notifications: [
    {
      title: "Add information about <span>Mother</span>",
      description: "Before that, you cannot order a gift.",
    },
    {
      title: "Add information about <span>Mother</span>",
      description: "Before that, you cannot order a gift.",
    },
  ],
};

export default app;
