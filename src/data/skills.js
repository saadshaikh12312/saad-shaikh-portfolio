export const skillsCategories = [
  {
    category: "Frontend",
    skills: ["HTML", "CSS", "JavaScript", "React", "Bootstrap"]
  },
  {
    category: "Backend",
    skills: ["Node.js", "Express.js", "Java", "Spring Boot", "REST APIs"]
  },
  {
    category: "Databases",
    skills: ["MongoDB", "Mongoose", "MySQL"]
  },
  {
    category: "Tools & Technologies",
    skills: ["Git", "GitHub", "Postman", "Cloudinary", "Mapbox"]
  },
  {
    category: "Core Concepts",
    skills: [
      "Data Structures & Algorithms",
      "Object-Oriented Programming",
      "DBMS",
      "Authentication & Authorization",
      "MVC Architecture"
    ]
  }
];

export const skillsGrouped = skillsCategories;

// Language classifications help explain technical strengths without assigning scores.
export const languageSkills = [
  { name: "JavaScript", type: "Programming language", relevantSkills: ["JavaScript", "Node.js", "Express.js", "React"] },
  { name: "Java", type: "Programming language", relevantSkills: ["Java", "Spring Boot", "Data Structures & Algorithms"] },
  { name: "HTML", type: "Markup language", relevantSkills: ["HTML"] },
  { name: "CSS", type: "Stylesheet language", relevantSkills: ["CSS", "Bootstrap"] },
  {
    name: "SQL",
    type: "Database query language",
    relevantSkills: ["MySQL"],
    evidenceNote: "The portfolio lists MySQL in Java backend development; it does not specify a separate SQL project or assessed SQL proficiency."
  }
];
