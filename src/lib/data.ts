import type { Faq, CampusMapPOI, RecommendedEvent, ClassSchedule } from './types';

export const campusInformation = `
## Campus Resources

### Library
- **Location:** Central Plaza
- **Hours:** Mon-Fri 8 AM - 12 AM, Sat-Sun 10 AM - 10 PM
- **Services:** Book borrowing, study rooms, computer access, printing services, research assistance.

### Student Health Center
- **Location:** Wellness Building, 1st Floor
- **Hours:** Mon-Fri 9 AM - 5 PM
- **Services:** General medical care, counseling services, vaccinations. Appointments recommended.

### Gym & Recreation Center
- **Location:** Eagle Athletics Complex
- **Hours:** Mon-Fri 6 AM - 11 PM, Sat-Sun 8 AM - 8 PM
- **Facilities:** Weight room, cardio machines, basketball courts, swimming pool.

## Class Schedules
- Class schedules for the current semester are available on the student portal.
- Course registration for the upcoming semester begins on a staggered basis according to class year. Check the registrar's website for specific dates.
- Final exam schedules are posted mid-semester.

## Campus Facilities
- **Dining Halls:** The main dining hall is located in the Student Union. Satellite cafes are present in the Library and Engineering Building.
- **Bookstore:** Located in the Student Union, offering textbooks, supplies, and university merchandise.
- **Computer Labs:** Available in the Library (24/7 access), Engineering Building, and Arts & Sciences building.

## Administrative Procedures

### Registration
- Course registration is done online via the student portal.
- Add/drop period is the first week of classes.
- A meeting with an academic advisor is required before registration for freshmen.

### Financial Aid
- The Financial Aid office is in the Administration Building, 2nd Floor.
- FAFSA and other financial aid application deadlines are published on the university website.
- Walk-in appointments are available Mon-Fri, 10 AM - 4 PM.

## Campus Policies

### Parking
- All vehicles must be registered with Campus Safety.
- Student parking is available in lots C, D, and G.
- Faculty parking is in lots A and B.
- Visitor parking is available in Lot V near the main entrance.
- Citations will be issued for violations.

### IT Services
- Free WiFi is available across campus under the network "CampusNet".
- For IT support, visit the help desk in the Library basement or email help@university.edu.

## Upcoming Events

### Annual Hackathon
- **Date:** November 15-16
- **Location:** Engineering Building Auditorium
- **Description:** A 24-hour coding competition with prizes. Open to all students.

### Fall Music Festival
- **Date:** October 28
- **Location:** The Great Lawn
- **Description:** Live music, food trucks, and activities.
`;

export const faqs: Faq[] = [
  {
    id: 1,
    question: "Where can I find the library's hours?",
    answer: "The library is open Monday to Friday from 8 AM to 12 AM, and on weekends from 10 AM to 10 PM. You can find more details on the library's official website.",
  },
  {
    id: 2,
    question: "How do I connect to the campus WiFi?",
    answer: 'Select the "CampusNet" network on your device. You may be prompted to log in with your student ID and password. For issues, contact the IT help desk.',
  },
  {
    id: 3,
    question: "Where can I park as a student?",
    answer: "Students with a valid parking permit can park in lots C, D, and G. Make sure your permit is clearly displayed.",
  },
  {
    id: 4,
    question: "How can I book a study room?",
    answer: "Study rooms in the library can be booked online through the library's website. You can reserve a room for up to 2 hours per day.",
  },
  {
    id: 5,
    question: "Are there vegetarian options at the dining hall?",
    answer: "Yes, all campus dining halls offer a variety of vegetarian and vegan options daily. You can check the daily menu online.",
  },
  {
    id: 6,
    question: "What are the gym's hours?",
    answer: "The Gym & Recreation Center is open Mon-Fri 6 AM - 11 PM, and Sat-Sun 8 AM - 8 PM.",
  },
  {
    id: 7,
    question: "How do I register for classes?",
    answer: "Course registration is done online via the student portal. The add/drop period is the first week of classes. Freshmen must meet with an academic advisor before registering.",
  },
  {
    id: 8,
    question: "Where is the Financial Aid office?",
    answer: "The Financial Aid office is in the Administration Building, 2nd Floor. Walk-in appointments are available Mon-Fri, 10 AM - 4 PM.",
  }
];

export const campusMapPOIs: CampusMapPOI[] = [
    {
        id: 1,
        name: "Main Library",
        description: "The central hub for research, study, and collaboration.",
        category: "library",
        x: 45,
        y: 40,
        hours: "8 AM - 12 AM",
    },
    {
        id: 2,
        name: "Engineering Building",
        description: "Home to the School of Engineering and computer labs.",
        category: "academic",
        x: 65,
        y: 30,
    },
    {
        id: 3,
        name: "Student Union",
        description: "Dining, bookstore, and student organization offices.",
        category: "recreation",
        x: 50,
        y: 60,
        hours: "7 AM - 11 PM",
    },
    {
        id: 4,
        name: "Administration Building",
        description: "Offices of the President, Registrar, and Admissions.",
        category: "admin",
        x: 30,
        y: 55,
        hours: "9 AM - 5 PM",
    },
    {
        id: 5,
        name: "Recreation Center",
        description: "State-of-the-art gym and fitness facilities.",
        category: "recreation",
        x: 75,
        y: 70,
        hours: "6 AM - 11 PM",
    }
];

export const recommendedEvents: RecommendedEvent[] = [
    {
        id: 1,
        name: "University Hackathon",
        description: "Join the annual 24-hour coding challenge. Innovate, build, and win amazing prizes!",
        date: "Nov 15-16, 2024",
        location: "Engineering Hall",
        category: "Academic",
        imageId: "event-1",
    },
    {
        id: 2,
        name: "Guest Lecture: AI & The Future",
        description: "A talk by renowned AI expert Dr. Evelyn Reed on the future of artificial intelligence.",
        date: "Oct 22, 2024",
        location: "Science Auditorium",
        category: "Academic",
        imageId: "event-2",
    },
    {
        id: 3,
        name: "Spring Music Festival",
        description: "Enjoy a full day of live music from local bands, food trucks, and fun activities on the Great Lawn.",
        date: "Apr 25, 2025",
        location: "The Great Lawn",
        category: "Social",
        imageId: "event-3",
    }
];

export const classSchedules: ClassSchedule[] = [
    {
        id: 1,
        courseName: "Introduction to AI",
        courseCode: "CS101",
        time: "10:00 AM - 11:30 AM",
        day: "Monday, Wednesday",
        location: "Hall A",
        instructor: "Dr. Alan Turing"
    },
    {
        id: 2,
        courseName: "Data Structures",
        courseCode: "CS201",
        time: "1:00 PM - 2:30 PM",
        day: "Monday, Wednesday",
        location: "Hall B",
        instructor: "Dr. Ada Lovelace"
    },
    {
        id: 3,
        courseName: "Web Development",
        courseCode: "CS301",
        time: "10:00 AM - 11:30 AM",
        day: "Tuesday, Thursday",
        location: "Lab 1",
        instructor: "Dr. Tim Berners-Lee"
    },
    {
        id: 4,
        courseName: "Operating Systems",
        courseCode: "CS351",
        time: "3:00 PM - 4:30 PM",
        day: "Tuesday, Thursday",
        location: "Hall C",
        instructor: "Dr. Linus Torvalds"
    }
];

