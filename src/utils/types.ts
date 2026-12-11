import data from "./data.json";

export type PortfolioData = typeof data;
export type SectionContent = PortfolioData["sections"]["skills"];
