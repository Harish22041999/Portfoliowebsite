export interface WorkshopItem {
  id: string;
  title: string;
  organizer: string;
  level: "International" | "National";
  dateOrMeta: string;
  featured?: boolean;
}

export const internationalWorkshops: WorkshopItem[] = [
  {
    id: "iit-patna-bilateral-2026",
    title: "Application of Geospatial Technologies for Urban Environmental Sustainability",
    organizer: "IIT Patna · 5-Day Indo–Sri Lankan Bilateral Workshop",
    level: "International",
    dateOrMeta: "17–21 Nov 2026",
    featured: true,
  },
  {
    id: "sakura-science-hirosaki-2024",
    title: "Weather Observation Data Analysis Techniques for Agricultural Production Forecasting by Machine Learning",
    organizer: "Hirosaki University & JST, Japan · Sakura Science Exchange Program",
    level: "International",
    dateOrMeta: "Club ID: 24100386",
    featured: true,
  },
  {
    id: "cwgs-crop-modeling-horticulture",
    title: "Crop Modeling for Horticultural Crops",
    organizer: "Centre for Water and Geospatial Studies (CWGS), TNAU, Coimbatore",
    level: "International",
    dateOrMeta: "International Training",
  },
  {
    id: "cwgs-sri-climate-rice",
    title: "SRI – A Climate Resilient Rice Cultivation Technology for Environmental and Economic Gains",
    organizer: "Centre for Water and Geospatial Studies (CWGS), TNAU, Coimbatore",
    level: "International",
    dateOrMeta: "International Workshop",
  },
];

export const nationalWorkshops: WorkshopItem[] = [
  {
    id: "giz-climate-risk-insurance",
    title: "Innovative Climate Risk Insurance",
    organizer: "Dept. of Remote Sensing & GIS, TNAU & GIZ, Germany",
    level: "National",
    dateOrMeta: "Inaugural Workshop",
    featured: true,
  },
  {
    id: "manage-cwrdm-water-climate",
    title: "Agricultural Water Management under Changing Climate Scenario",
    organizer: "KSCSTE-CWRDM, Kozhikode & MANAGE, Hyderabad",
    level: "National",
    dateOrMeta: "3-Day Training Program",
    featured: true,
  },
  {
    id: "cwgs-cgwb-water-research",
    title: "Research Options in Water Management in Agriculture Sector",
    organizer: "CWGS, TNAU & Central Groundwater Board (CGWB), Chennai",
    level: "National",
    dateOrMeta: "Stakeholders Workshop",
  },
  {
    id: "cwgs-yes-tech-crop-sim",
    title: "Implementation of Crop Simulation Model under YES-TECH Programme of PMFBY",
    organizer: "Centre for Water and Geospatial Studies (CWGS), TNAU, Coimbatore",
    level: "National",
    dateOrMeta: "Technical Training",
  },
  {
    id: "cwgs-yes-tech-pmfby",
    title: "Implementation of YES-TECH under PMFBY",
    organizer: "Centre for Water and Geospatial Studies (CWGS), TNAU, Coimbatore",
    level: "National",
    dateOrMeta: "Hand-Holding Workshop",
  },
  {
    id: "indaca-geoinformatics-groundwater",
    title: "Geoinformatics in Groundwater Dynamics",
    organizer: "Indaca Institute of Skills, India",
    level: "National",
    dateOrMeta: "Technical Certification",
  },
];

export const allWorkshops: WorkshopItem[] = [
  ...internationalWorkshops,
  ...nationalWorkshops,
];
