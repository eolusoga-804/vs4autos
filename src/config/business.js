const business = {
  name: "Vs4autos",
  legalName: "Vs4autos",

  branding: {
    tagline: "Professional Mobile Vehicle Service",
    description:
      "Reliable mobile mechanic services delivered at your home or workplace across Greater Manchester, Stockport and High Peak.",
  },

  location: {
    country: "United Kingdom",
    region: "Greater Manchester",
    serviceArea: "Manchester, Stockport & High Peak",
  },

  contact: {
    phone: "",
    email: "info@vs4autos.com",
    whatsapp: "",
  },

  social: {
    facebook: "",
    instagram: "",
    whatsapp: "",
  },

  offers: {
    newCustomerDiscount: "£15 OFF",
    fullServiceFrom: "£140",
  },

  services: [
    {
      name: "Interim Servicing",
      description:
        "Essential routine servicing to help keep your vehicle running reliably.",
    },
    {
      name: "Full & Major Servicing",
      description:
        "Comprehensive servicing designed to keep your vehicle maintained and road ready.",
    },
    {
      name: "Brakes",
      description:
        "Brake inspections, repairs and replacement of worn braking components.",
    },
    {
      name: "Diagnostics",
      description:
        "Professional vehicle diagnostics to identify faults and warning-light issues.",
    },
    {
      name: "Repairs & Maintenance",
      description:
        "Practical vehicle repairs and ongoing maintenance carried out at your location.",
    },
    {
      name: "Batteries",
      description:
        "Battery testing, replacement and related starting-system assistance.",
    },
  ],

  benefits: [
    "We come to your home or workplace",
    "No garage drop-off",
    "No waiting around",
    "OEM quality parts used",
  ],

  quote: {
    heading: "Get Your Free Quote",
    description:
      "Send your vehicle registration and postcode for a free, no-obligation quote.",
    requiredFields: ["registration", "postcode"],
  },
};

export default business;
