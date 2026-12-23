export const sessionsList = Array.from({ length: 10 }).map((_, index) => (2024 + index).toString() + "/" + (2025 + index).toString());

export const SCORE_LIMITS = {
    firstCA: 20,
    secondCA: 20,
    exam: 60,
} as const;

export const SCHOOL_INFO = {
    name: "DIVINE TOUCH ROYAL INSTITUTE",
    addressLine1: "1, CHIEF MICHAEL EYIMOFE STREET,  OREROKPE",
    addressLine2: "DELTA STATE, NIGERIA",
    motto: "Service to Humanity in the Fear of God.",
    logoPath: "./school-logo.png",
} as const;
