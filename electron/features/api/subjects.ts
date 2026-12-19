import { Subject } from "@shared/types";
import { classList } from "./classes";

const idsStartingWith = (prefix: string) =>
  classList.filter((c) => c.id.startsWith(prefix)).map((c) => c.id);

const NURSERY = idsStartingWith("nursery");
const PRIMARY = idsStartingWith("primary");
const JSS = idsStartingWith("jss");
const SSS = idsStartingWith("ss");

export const subjects: Subject[] = [
  // Shared across more than one level
  { name: "English Language", eligibleClasses: [...NURSERY, ...PRIMARY, ...SSS], isTrade: false },
  { name: "Mathematics", eligibleClasses: [...PRIMARY, ...JSS], isTrade: false },
  { name: "Social Studies", eligibleClasses: [...NURSERY, ...PRIMARY], isTrade: false },
  { name: "Computer Science", eligibleClasses: [...NURSERY, ...PRIMARY], isTrade: false },
  { name: "General Science", eligibleClasses: [...NURSERY, ...PRIMARY], isTrade: false },
  { name: "Hand Writing", eligibleClasses: [...NURSERY, ...PRIMARY], isTrade: false },
  { name: "Christian Religious Studies", eligibleClasses: [...JSS, ...SSS], isTrade: false },
  { name: "Nigerian History", eligibleClasses: [...JSS, ...SSS], isTrade: false },
  { name: "Digital Technologies", eligibleClasses: [...JSS, ...SSS], isTrade: false },

  // Nursery only
  { name: "Mathematics (Numerics)", eligibleClasses: NURSERY, isTrade: false },
  { name: "Creative Art", eligibleClasses: NURSERY, isTrade: false },
  { name: "Health Science", eligibleClasses: NURSERY, isTrade: false },
  { name: "Music", eligibleClasses: NURSERY, isTrade: false },
  { name: "Rhymes", eligibleClasses: NURSERY, isTrade: false },
  { name: "C.R.S.", eligibleClasses: NURSERY, isTrade: false },

  // Primary only
  { name: "Quantitative Reasoning", eligibleClasses: PRIMARY, isTrade: false },
  { name: "C.R.K.", eligibleClasses: PRIMARY, isTrade: false },
  { name: "Home Economics", eligibleClasses: PRIMARY, isTrade: false },
  { name: "Basic Science/Technology", eligibleClasses: PRIMARY, isTrade: false },
  { name: "P.H.E.", eligibleClasses: PRIMARY, isTrade: false },
  { name: "Agricultural Science", eligibleClasses: PRIMARY, isTrade: false },
  { name: "Verbal Reasoning", eligibleClasses: PRIMARY, isTrade: false },
  { name: "Civic Education", eligibleClasses: PRIMARY, isTrade: false },
  { name: "Literature", eligibleClasses: PRIMARY, isTrade: false },
  { name: "Culture and Creative Art", eligibleClasses: PRIMARY, isTrade: false },

  // Junior secondary only
  { name: "English Studies", eligibleClasses: JSS, isTrade: false },
  { name: "Physical and Health Education", eligibleClasses: JSS, isTrade: false },
  { name: "Islamic Studies", eligibleClasses: JSS, isTrade: false },
  { name: "Social and Citizenship Studies", eligibleClasses: JSS, isTrade: false },
  { name: "Cultural and Creative Arts (CCA)", eligibleClasses: JSS, isTrade: false },
  { name: "French", eligibleClasses: JSS, isTrade: false },
  { name: "Intermediate Science", eligibleClasses: JSS, isTrade: false },
  { name: "Business Studies", eligibleClasses: JSS, isTrade: false },
  { name: "Trade Subjects", eligibleClasses: JSS, isTrade: true },
  { name: "Basic Science and Technology", eligibleClasses: JSS, isTrade: false },
  { name: "Pre-Vocational Studies", eligibleClasses: JSS, isTrade: false },
  { name: "National Values", eligibleClasses: JSS, isTrade: false },

  // Senior secondary only
  { name: "General Mathematics", eligibleClasses: SSS, isTrade: false },
  { name: "Citizenship and Heritage Studies", eligibleClasses: SSS, isTrade: false },
  { name: "Biology", eligibleClasses: SSS, isTrade: false },
  { name: "Chemistry", eligibleClasses: SSS, isTrade: false },
  { name: "Physics", eligibleClasses: SSS, isTrade: false },
  { name: "Agriculture", eligibleClasses: SSS, isTrade: false },
  { name: "Further Mathematics", eligibleClasses: SSS, isTrade: false },
  { name: "Foods & Nutrition", eligibleClasses: SSS, isTrade: false },
  { name: "Geography", eligibleClasses: SSS, isTrade: false },
  { name: "Technical Drawing", eligibleClasses: SSS, isTrade: false },
  { name: "Government", eligibleClasses: SSS, isTrade: false },
  { name: "Visual Arts", eligibleClasses: SSS, isTrade: false },
  { name: "Literature in English", eligibleClasses: SSS, isTrade: false },
  { name: "Catering Craft", eligibleClasses: SSS, isTrade: false },
  { name: "Accounting", eligibleClasses: SSS, isTrade: false },
  { name: "Commerce", eligibleClasses: SSS, isTrade: false },
  { name: "Marketing", eligibleClasses: SSS, isTrade: false },
  { name: "Economics", eligibleClasses: SSS, isTrade: false },

  // Senior secondary trade subjects (students choose one)
  { name: "Solar Photovoltaic Installation and Maintenance", eligibleClasses: SSS, isTrade: true },
  { name: "Fashion Design and Garment Making", eligibleClasses: SSS, isTrade: true },
  { name: "Livestock Farming", eligibleClasses: SSS, isTrade: true },
  { name: "Beauty and Cosmetology", eligibleClasses: SSS, isTrade: true },
  { name: "Computer Hardware and GSM Repairs", eligibleClasses: SSS, isTrade: true },
  { name: "Horticulture and Crop Production", eligibleClasses: SSS, isTrade: true },
];