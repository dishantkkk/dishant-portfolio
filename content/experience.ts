export type Role = { title: string; from: string; to: string | null };
export type Job = {
  id: string; company: string; place?: string; kind: "job" | "early";
  /** One line on what the time there was about. */
  gist?: string;
  roles: Role[]; points: string[]; stack: string[];
};

// Dates are YYYY-MM. `to: null` means "still here". The career chart is drawn from these.
export const experience: Job[] = [
  {
    id: "jpmorganchase", company: "JPMorganChase", place: "Bengaluru", kind: "job",
    gist: "Two internal products, owned end to end.",
    roles: [{ title: "Software Engineer II", from: "2024-10", to: null }],
    points: [
      "Delivered two internal products as the sole developer: a document management service, and a task and workflow management system.",
      "Built the workflow system on PostgreSQL, Kafka and Redis, using ShedLock so a scheduled job runs once even when several instances are up.",
      "Design, build and run Java and Spring Boot services and REST APIs on Docker, Kubernetes and AWS EKS.",
      "Designed APIs around 300–500 ms response-time targets.",
      "Built AI agents for developer productivity that take on repetitive, multi-step engineering chores.",
    ],
    stack: ["Java", "Spring Boot", "Kafka", "PostgreSQL", "Redis", "ShedLock", "Docker", "Kubernetes", "AWS EKS"],
  },
  {
    id: "brillio", company: "Brillio", place: "Bengaluru", kind: "job",
    gist: "Led a cloud migration and earned a promotion to senior.",
    roles: [
      { title: "Senior Software Development Engineer", from: "2024-04", to: "2024-10" },
      { title: "Software Development Engineer", from: "2022-04", to: "2024-03" },
    ],
    points: [
      "Led the migration of Kafka-based Spring Boot applications to Azure Kubernetes Service.",
      "Designed Spring Boot microservices with configuration kept outside the code in Spring Cloud Config.",
      "Automated configuration management with Python to speed up deployments.",
      "Load tested services with JMeter and tuned performance and resource use from the results.",
      "Shipped REST APIs on Docker and Kubernetes with CI/CD on GitHub Actions.",
    ],
    stack: ["Java", "Spring Boot", "Spring Cloud", "Kafka", "Azure AKS", "Docker", "Kubernetes", "GitHub Actions", "Python", "JMeter"],
  },
  {
    id: "cognizant", company: "Cognizant", place: "Remote", kind: "job",
    gist: "First production code, first production issues.",
    roles: [
      { title: "Programmer Analyst", from: "2022-01", to: "2022-04" },
      { title: "Programmer Analyst Trainee", from: "2021-01", to: "2021-12" },
    ],
    points: [
      "Built features for a client project with Spring Boot and Spring Data JPA.",
      "Handled daily production monitoring, and found and fixed operational issues.",
      "Led a team of four to build Weddington, a matrimonial platform.",
    ],
    stack: ["Java", "Spring Boot", "Spring Data JPA", "MySQL", "AWS"],
  },
  {
    id: "ninth-dimension", company: "Ninth Dimension IT Solutions", kind: "early",
    roles: [{ title: "Full Stack Developer Intern", from: "2020-05", to: "2020-08" }],
    points: ["Worked across the front end and the Java back end in a real development team, with real Git conflicts."],
    stack: ["Java", "JavaScript", "HTML", "Bootstrap"],
  },
  {
    id: "centum", company: "Centum Foundation", kind: "early",
    roles: [{ title: "Java Full Stack Trainee", from: "2019-10", to: "2020-04" }],
    points: ["Completed the Java full stack programme with Centum Learning (upGrad) and built Smart Healthcare, a hospital management system, in a team of four."],
    stack: ["Java", "Servlets", "JSP", "MySQL"],
  },
  {
    id: "zeal", company: "Zeal Institute, Ghaziabad", kind: "early",
    roles: [{ title: "Java Trainee", from: "2018-06", to: "2018-12" }],
    points: ["Learned core and advanced Java. This is where Hello World happened."],
    stack: ["Core Java", "Advanced Java"],
  },
];
