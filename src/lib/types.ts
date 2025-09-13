
export type Faq = {
    id: number;
    question: string;
    answer: string;
};

export type CampusMapPOI = {
    id: number;
    name: string;
    description: string;
    category: "academic" | "library" | "admin" | "recreation";
    x: number; // percentage
    y: number; // percentage
    hours?: string;
};

export type RecommendedEvent = {
    id: number;
    name: string;
    description: string;
    date: string;
    location: string;
    category: "Academic" | "Social" | "Sports";
    imageId: string;
};

export type ClassSchedule = {
    id: number;
    courseName: string;
    courseCode: string;
    time: string;
    day: string;
    location: string;
    instructor: string;
};
