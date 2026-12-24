const addressLines = [
  "Door No. 39-9-4/31,",
  "Flat No. 103, 1st Floor,",
  "Beside Ayyappa Swamy Temple,",
  "Sheelanagar,",
  "Visakhapatnam - 530012.",
];

export const center = {
  name: "Grace Medical Center",
  managingDirector: "Mohd. Naem",
  mobile: "+91 9312280634",
  mobileLink: "+919312280634",
  phone: "0891 4115365",
  phoneLink: "+918914115365",
  email: "info@gmcvizag.com",
  additionalEmail: "naeem_gaur@yahoo.co.in",
  addressLines,
  address: addressLines.join(" "),
};

export const wafidLinks = {
  home: "https://wafid.com/",
  booking: "https://wafid.com/en/book-appointment/",
  status: "https://wafid.com/en/medical-status-search/",
  centers: "https://wafid.com/en/medical-center/search/",
  faq: "https://wafid.com/en/faq/",
};

export const mapSearchUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(center.address)}`;
export const mapEmbedUrl = `https://www.google.com/maps?q=${encodeURIComponent(center.address)}&output=embed`;
export const whatsappContactUrl = "https://wa.me/919312280634";
export const whatsappUrl = `https://wa.me/919312280634?text=${encodeURIComponent("Hello Grace Medical Center, I have a question about GCC medical examination guidance.")}`;
