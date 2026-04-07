export type HomeDictionary = {
  topBar: {
    license: string;
    phone: string;
    mobile: string;
  };
  nav: {
    brand: string;
    links: string[];
    contact: string;
    cvBuilder: string;
    jobs: string;
    langLabel: string;
  };
  hero: {
    badge: string;
    titleStart: string;
    titleHighlight: string;
    titleEnd: string;
    description: string;
    applyCta: string;
    hireCta: string;
  };
  search: {
    placeholder: string;
    allCountries: string;
    button: string;
  };
  chips: string[];
  process: {
    title: string;
    subtitle: string;
    viewAll: string;
    steps: Array<{
      title: string;
      description: string;
    }>;
  };
  globalReach: {
    badge: string;
    title: string;
    subtitle: string;
    regions: Array<{
      name: string;
      countries: Array<{
        name: string;
        flag: string;
      }>;
    }>;
  };
  testimonials: {
    badge: string;
    title: string;
    subtitle: string;
    items: Array<{
      quote: string;
      name: string;
      company: string;
      role: string;
    }>;
  };
  cta: {
    badge: string;
    title: string;
    subtitle: string;
    recruiter: {
      title: string;
      description: string;
      button: string;
    };
    jobSeeker: {
      title: string;
      description: string;
      button: string;
    };
  };
  newsletter: {
    badge: string;
    title: string;
    subtitle: string;
    placeholder: string;
    button: string;
    note: string;
  };
  aboutPage: {
    heroTitle: string;
    heroSubtitle: string;
    introTitle: string;
    introBody: string;
    visionTitle: string;
    visionBody: string;
    missionTitle: string;
    missionBody: string;
    chairmanTitle: string;
    chairmanMessageTitle: string;
    chairmanMessage: string;
    chairmanName: string;
    chairmanRole: string;
  };
  servicesPage: {
    heroTitle: string;
    heroSubtitle: string;
    sectionTitle: string;
    sectionSubtitle: string;
    services: Array<{
      title: string;
      description: string;
    }>;
    industriesTitle: string;
    industries: string[];
    processTitle: string;
    processSteps: string[];
    closingTitle: string;
    closingBody: string;
  };
  contactPage: {
    heroTitle: string;
    heroSubtitle: string;
    detailsTitle: string;
    phoneLabel: string;
    emailLabel: string;
    officeLabel: string;
    officeValue: string;
    hoursLabel: string;
    hoursValue: string;
    formTitle: string;
    formSubtitle: string;
    nameLabel: string;
    emailInputLabel: string;
    subjectLabel: string;
    messageLabel: string;
    submitLabel: string;
    mapTitle: string;
    mapNote: string;
  };
  cvBuilderPage: {
    heroTitle: string;
    heroSubtitle: string;
    saveDraft: string;
    submitCv: string;
    downloadPdf: string;
    livePreview: string;
    sectionsTitle: string;
  };
  footer: {
    about: {
      license: string;
      certification: string;
      description: string;
      officeTitle: string;
      officeAddress: string;
      officeContact: string;
      officeEmail: string;
    };
    columns: Array<{
      title: string;
      links: string[];
    }>;
    copyright: string;
  };
};
