export interface JournalArticle {
  id: string;
  title: string;
  journal: string;
  citation?: string;
  year: number;
  authors: string;
  doi: string;
  url: string;
  status: "Published" | "Under Review" | "Manuscript";
  statusNote?: string;
  category: string;
}

export const publishedArticles: JournalArticle[] = [
  {
    id: "maj-coimbatore-gwpz-2026",
    title: "Integrated GIS based multi-criteria decision analysis for groundwater potential mapping in Coimbatore District, Tamil Nadu",
    journal: "Madras Agricultural Journal",
    citation: "113 (7–9), 185–201",
    year: 2026,
    authors: "M. Harish, S. Pazhanivelan, D. Muthumanickam, S. Selvakumar, A. P. Sivamurugan, K. P. Ragunath",
    doi: "10.29321/MAJ.10.261455",
    url: "https://doi.org/10.29321/MAJ.10.261455",
    status: "Published",
    category: "Groundwater & Spatial MCDA"
  },
  {
    id: "global-hydrological-review-2025",
    title: "Global hydrological model: A comprehensive review of types, applications and uncertainties",
    journal: "Plant Science Today",
    year: 2025,
    authors: "M. Harish, S. Pazhanivelan, D. Muthumanickam, S. Selvakumar, A. P. Sivamurugan, K. P. Ragunath",
    doi: "10.14719/pst.5960",
    url: "https://doi.org/10.14719/pst.5960",
    status: "Published",
    category: "Hydrology & Physical Modeling"
  },
  {
    id: "mango-ml-mapping-2025",
    title: "Mapping of mango cropping area using machine learning techniques in Tamil Nadu",
    journal: "Plant Science Today",
    year: 2025,
    authors: "R. Chinnu, P. Sellaperumal, N. K. Sathyamoorthy, V. P. Irene, R. Kaliaperumal, V. Sendhilvel, M. Harish",
    doi: "10.14719/pst.8760",
    url: "https://doi.org/10.14719/pst.8760",
    status: "Published",
    category: "Machine Learning & Remote Sensing"
  },
  {
    id: "mango-vhr-satellite-2023",
    title: "Mango Area Mapping Using Very High-Resolution Satellite Data in Major Blocks of Krishnagiri District, Tamil Nadu, India",
    journal: "International Journal of Environment and Climate Change",
    citation: "13(9), 811–818",
    year: 2023,
    authors: "M. Harish, R. Kaliaperumal, S. Pazhanivelan, C. Sivakumar, R. Kumaraperumal",
    doi: "10.9734/ijecc/2023/v13i92302",
    url: "https://doi.org/10.9734/ijecc/2023/v13i92302",
    status: "Published",
    category: "Satellite Earth Observation"
  }
];

export const submittedManuscripts: JournalArticle[] = [
  {
    id: "hydrochemical-ml-infiltration-2026",
    title: "Hydrochemical Characterization of Groundwater and Machine Learning Based Infiltration Modelling Using Remote Sensing and Geospatial Techniques",
    journal: "Oriental Journal of Chemistry",
    year: 2026,
    authors: "M. Harish (First Author)",
    doi: "Submitted Manuscript",
    url: "#",
    status: "Under Review",
    statusNote: "Submitted · Oriental Journal of Chemistry",
    category: "Hydrochemistry & ML Modeling"
  },
  {
    id: "sar-glcm-forest-structure-2026",
    title: "Sensitivity Assessment of Multi-Frequency SAR Backscatter and GLCM Texture Features for Forest Structural Characterization in Tamil Nadu, India",
    journal: "MASU (Madras Agricultural Journal)",
    year: 2026,
    authors: "M. Harish (First Author)",
    doi: "Submitted Manuscript",
    url: "#",
    status: "Under Review",
    statusNote: "Submitted · MASU",
    category: "Multi-Frequency SAR & Texture Analysis"
  },
  {
    id: "digital-twin-hyperspectral-carbon-2026",
    title: "Digital Twin-Driven Carbon Monitoring in Agriculture: Integrating Hyperspectral Remote Sensing for Next-Generation Sustainable Farming Systems",
    journal: "First-Author Manuscript",
    year: 2026,
    authors: "M. Harish (First Author)",
    doi: "Manuscript",
    url: "#",
    status: "Manuscript",
    statusNote: "First-Author Manuscript",
    category: "Hyperspectral Remote Sensing & Digital Twins"
  },
  {
    id: "hydroclimatic-trend-ml-groundwater-2026",
    title: "Hydroclimatic and Land Use Impacts on Groundwater in a Semi-Arid Indian River Basin Using Trend Analysis and Machine Learning",
    journal: "First-Author Manuscript",
    year: 2026,
    authors: "M. Harish (First Author)",
    doi: "Manuscript",
    url: "#",
    status: "Manuscript",
    statusNote: "First-Author Manuscript",
    category: "Hydroclimatic Trend & ML Analysis"
  },
  {
    id: "hybrid-sar-optical-cnn-unet-water-2026",
    title: "A Hybrid SAR - Optical and CNN U - Net Framework for Water Body Structure Delineation and Surface Water Extent Mapping with Tank Storage Estimation During the Northeast Monsoon of Semi Arid Southern India",
    journal: "First-Author Manuscript",
    year: 2026,
    authors: "M. Harish (First Author)",
    doi: "Manuscript",
    url: "#",
    status: "Manuscript",
    statusNote: "First-Author Manuscript",
    category: "Deep Learning (CNN U-Net) & SAR-Optical"
  }
];

export const popularArticles = [
  {
    id: "times-of-agriculture-watershed",
    title: "Application of Remote Sensing in Watershed Management",
    publication: "Times of Agriculture – Monthly E-Magazine",
  },
  {
    id: "agrigate-lulc-maps",
    title: "Land Use Land Cover Maps",
    publication: "AgriGate – An International Multidisciplinary e-Magazine",
  },
];

export const reviewerJournals = [
  "International Journal of Environment and Climate Change",
  "Journal of Scientific Research and Reports",
];

export const publicationsData = [
  ...publishedArticles.map((a) => ({
    id: a.id,
    title: a.title,
    venueOrIssuer: `${a.journal}${a.citation ? ` (${a.citation})` : ''} · DOI: ${a.doi}`,
    yearOrRef: `${a.year}`,
    description: `Authors: ${a.authors}. Peer-reviewed research article in ${a.category}.`,
  })),
  {
    id: "copyright-swat-weather",
    title: "SWAT Weather Data Generator (SW-17836/2026-CO)",
    venueOrIssuer: "Copyright Office, Government of India",
    yearOrRef: "2026",
    description: "Registered proprietary software copyright for automated meteorological extraction and SWAT formatting.",
  },
  {
    id: "sakura-science-japan",
    title: "Sakura Science Exchange Fellow — Weather Observation AI",
    venueOrIssuer: "Hirosaki University & JST, Japan (Club ID: 24100386)",
    yearOrRef: "2024",
    description: "International scientific exchange program in weather observation data analysis and machine learning forecasting.",
  },
];
