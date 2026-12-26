export const site = {
  name: "Dishant Kumar Kushwaha",
  short: "Dishant",
  role: "Backend Engineer",
  email: "dishantkushwaha71@gmail.com",
  github: "https://github.com/dishantkkk",
  linkedin: "https://www.linkedin.com/in/dishantkkk/",
  // Channel-ID link: keeps working when the @handle changes.
  youtube: "https://www.youtube.com/channel/UCyECjAlrcWK0CksQx-8idmw",
  instagram: "https://www.instagram.com/dishantinbeta/",
  channel: "Dishant in Beta",
  location: "Bengaluru, India",
  hasResume: true,
  resume: "/resume",
};

export const roles = ["reliable APIs", "event-driven systems", "microservices on Kubernetes", "AI agents for developers", "cloud-native backends"];

export const stats = [
  { to: 5, suffix: "+", label: "years in production" },
  { to: 3, suffix: "", label: "companies" },
  { to: 12, suffix: "", label: "featured projects" },
  { to: 40, suffix: "+", label: "public repos" },
];

export const experience = [
  {
    company: "JPMorganChase", place: "Bengaluru", type: "Full-time",
    roles: [{ title: "Software Engineer 2", period: "Oct 2024 – Present" }],
    points: [
      "Design, build and own backend services and REST APIs in Java and Spring Boot, deployed with Docker and Kubernetes on AWS EKS.",
      "Delivered two internal products end to end as the sole developer: a document management service and a task and workflow management system.",
      "Built the workflow system on PostgreSQL, Kafka and Redis (ElastiCache), with scheduled jobs coordinated across instances using ShedLock.",
      "Designed APIs to meet strict 300–500 ms response-time SLAs and tuned them for consistent performance.",
      "Built AI-driven developer-productivity agents that automate vulnerability remediation (fix, re-scan, deploy, test, report) and environment access, cutting repetitive work from hours to minutes.",
    ],
    stack: ["Java", "Spring Boot", "Kafka", "PostgreSQL", "Redis", "ShedLock", "Docker", "Kubernetes", "AWS EKS", "AI agents"],
  },
  {
    company: "Brillio", place: "Bengaluru", type: "Full-time",
    roles: [{ title: "Senior Software Development Engineer", period: "Apr 2024 – Oct 2024" }, { title: "Software Development Engineer", period: "Apr 2022 – Mar 2024" }],
    points: [
      "Designed scalable microservices with Spring Boot and used Spring Cloud Config for externalised configuration.",
      "Led the migration of Java and Spring Boot applications that use Kafka from one cloud to Azure Kubernetes Service (AKS).",
      "Automated configuration management with Python scripts to speed up deployments.",
      "Load tested with JMeter and Pax to tune performance and resource use.",
      "Shipped REST APIs on Docker and Kubernetes, with CI/CD on GitHub Actions.",
      "Built signup, login (Spring Security) and CRUD features for an internal product.",
    ],
    stack: ["Spring Boot", "Spring Cloud", "Kafka", "Docker", "Kubernetes", "GitHub Actions", "Python", "JMeter"],
  },
  {
    company: "Cognizant", place: "Remote", type: "Full-time",
    roles: [{ title: "Programmer Analyst", period: "Jan 2022 – Apr 2022" }, { title: "Programmer Analyst Trainee", period: "Jan 2021 – Dec 2021" }],
    points: [
      "Built new features for the Dun & Bradstreet GTS project with Spring Boot.",
      "Managed relational data with Spring Data JPA and handled daily monitoring, finding and fixing operational issues.",
      "Worked with AWS for cloud infrastructure.",
      "Led a team of four to build Weddington, a matrimonial platform.",
    ],
    stack: ["Java", "Spring Boot", "Spring Data JPA", "MySQL", "AWS"],
  },
  {
    company: "Ninth Dimension IT Solutions Pvt Ltd", place: "", type: "Internship",
    roles: [{ title: "Full Stack Developer Intern", period: "May 2020 – Aug 2020" }],
    points: ["Worked on full stack web development across the front end and the Java back end.", "Built and tested features in a real development team, using Git-based workflows."], stack: ["Java", "JavaScript", "HTML", "Bootstrap"],
  },
  {
    company: "Centum Foundation", place: "", type: "Training",
    roles: [{ title: "Java Full Stack Trainee", period: "Oct 2019 – Apr 2020" }],
    points: ["Completed the Java full stack programme with Centum Learning (upGrad) and earned the certification.", "Built Smart Healthcare, a hospital management system, with a team of four."],
    stack: ["Java", "Servlets", "JSP", "MySQL"],
  },
  {
    company: "Zeal Institute, Ghaziabad", place: "Ghaziabad", type: "Training",
    roles: [{ title: "Java Trainee", period: "Jun 2018 – Dec 2018" }],
    points: ["Learned core and advanced Java, and earned the Java core and advanced certification."], stack: ["Core Java", "Advanced Java"],
  },
];

export const education = {
  degree: "B.Tech", school: "R.D. Engineering College, Ghaziabad",
  university: "Dr. A.P.J. Abdul Kalam Technical University (AKTU), Lucknow",
  period: "Aug 2016 – Aug 2020", cgpa: "8.86",
  volunteering: "Event Organizer, Science and Technology, R.D. Engineering College (Dec 2019 – Jan 2020)",
};

export const certs = [
  { name: "Docker", by: "Udemy", date: "Sep 2022" },
  { name: "Java Full Stack", by: "Centum Learning (upGrad)", date: "Jun 2020" },
  { name: "Java Core and Advanced", by: "Zeal Educates", date: "Dec 2019" },
];

export const skills = [
  { group: "Languages and frameworks", items: ["Java", "Spring Boot", "Spring Data JPA", "Spring Security", "Spring Cloud", "Python", "Go", "JavaScript", "React", "Angular"] },
  { group: "Architecture", items: ["Microservices", "REST APIs", "Event-driven design", "MVC", "API gateway", "Service discovery"] },
  { group: "Data and messaging", items: ["PostgreSQL", "MySQL", "Kafka (Avro)", "Redis", "ShedLock", "JPA / Hibernate"] },
  { group: "Cloud and DevOps", items: ["AWS EKS", "Azure AKS", "Docker", "Kubernetes", "Jenkins", "GitHub Actions", "SonarQube", "Linux"] },
  { group: "Quality and monitoring", items: ["JMeter", "Prometheus", "Grafana", "ELK stack"] },
];

const gh = (r) => `https://github.com/dishantkkk/${r}`;

export const projects = [
  {
    slug: "saas-crm-billing", title: "SaaS CRM, Invoicing and Billing Platform", year: "2025", cat: ["Backend", "Cloud"],
    summary: "A microservices backend for a SaaS CRM with invoicing, billing and an AI assistant, split into config, discovery, gateway, auth and user services.",
    highlights: ["Central config server so every service reads its settings from one place.", "Service discovery and an API gateway as the single entry point.", "Separate auth and user services that own their own concerns.", "Built to grow into billing, invoicing and an AI assistant."],
    stack: ["Java", "Spring Boot", "Spring Cloud", "Microservices"],
    repos: [["Gateway", "gateway-service"], ["Auth", "auth-service"], ["User", "user-service"], ["Discovery", "discovery-service"], ["Config", "config-service"]].map(([l, r]) => ({ label: l, url: gh(r) })),
  },
  {
    slug: "task-management", title: "Task Management System", year: "2025", cat: ["Full-stack", "Cloud"],
    summary: "A full stack task manager with a Spring Boot 3 backend, a React front end and a complete CI/CD and observability setup.",
    highlights: ["JWT authentication, email verification, password reset and a role-based admin panel.", "Task scheduling with Redis and ShedLock, and Kafka (Avro) event publishing.", "React, Tailwind CSS and Framer Motion UI with filters, light and dark themes and a drawer-based task view.", "Jenkins pipeline with SonarQube analysis, Docker images and Kubernetes (Minikube) deployment.", "Metrics in Prometheus and Grafana, logs through Elasticsearch and Logstash."],
    stack: ["Java 17", "Spring Boot 3", "Kafka", "Redis", "React", "Tailwind", "Docker", "Kubernetes", "Jenkins"],
    repos: [{ label: "Backend", url: gh("task-management-backend") }, { label: "UI", url: gh("task-management-ui") }],
  },
  {
    slug: "blog-app", title: "Blog Application", year: "2023", cat: ["Full-stack"],
    summary: "A blogging platform: a Spring Boot REST API with JWT auth and Swagger docs, and a React front end.",
    highlights: ["Users, categories, posts and comments with full CRUD.", "JWT authentication with Spring Security, plus validation and a global exception handler.", "Post image upload, keyword search, and paging and sorting on post lists.", "Swagger / OpenAPI docs and separate dev and prod profiles.", "React UI consuming the API."],
    stack: ["Java", "Spring Boot", "Spring Security", "JWT", "MySQL", "React"],
    repos: [{ label: "API", url: gh("blog-app-api") }, { label: "UI", url: gh("blog-app-ui") }],
  },
  {
    slug: "authenticated-app", title: "Spring Security 6 Auth Starter", year: "2023", cat: ["Backend"],
    summary: "Stateless JWT authentication with Spring Security 6 and Spring Boot 3, using RSA-signed tokens and role-based access.",
    highlights: ["Register and login endpoints that return a signed JWT.", "RSA key pair generated at startup to sign and verify tokens through the OAuth2 resource server.", "Role-based access: user endpoints for USER and ADMIN, admin endpoints for ADMIN only.", "A reusable starting point for secured APIs."],
    stack: ["Java 17", "Spring Boot 3", "Spring Security 6", "JWT"], repos: [{ label: "Code", url: gh("AuthenticatedApp") }],
  },
  {
    slug: "microservices-ecommerce", title: "Microservices E-commerce", year: "2023", cat: ["Backend", "Cloud"],
    summary: "An e-commerce backend of Spring Cloud microservices: product, order, inventory and notification services behind an OAuth2 API gateway.",
    highlights: ["Eureka service discovery and a Spring Cloud Gateway secured with Keycloak JWTs.", "Order service calls inventory through OpenFeign with a Resilience4j circuit breaker.", "Order events go over RabbitMQ (Spring Cloud Stream) to the notification service.", "Central config with Spring Cloud Config and Bus, with secrets in HashiCorp Vault.", "Distributed tracing with Micrometer and Zipkin, and JSON logs via Logstash encoder."],
    stack: ["Java 17", "Spring Boot 3", "Spring Cloud", "Resilience4j", "Keycloak", "MongoDB", "MySQL", "RabbitMQ", "Vault", "Zipkin"],
    repos: [{ label: "Services", url: gh("microservices-ecommerce") }, { label: "Config server", url: gh("config-server") }],
  },
  {
    slug: "exam-portal", title: "Online Exam Portal", year: "2022", cat: ["Full-stack"],
    summary: "An online exam portal built with Spring Boot and Angular.",
    highlights: ["Angular front end for exam takers and admins.", "Spring Boot API for exams, questions and results."],
    stack: ["Java", "Spring Boot", "Angular"], repos: [{ label: "Code", url: gh("exam-portal-SpringBoot-Angular") }],
  },
  {
    slug: "ecommerce-angular", title: "E-commerce (Spring Boot + Angular)", year: "2022", cat: ["Full-stack"],
    summary: "A shopping application with an Angular storefront and a Spring Boot backend.",
    highlights: ["Product browsing and cart flow in Angular.", "Backend API in Spring Boot."],
    stack: ["Java", "Spring Boot", "Angular"], repos: [{ label: "Code", url: gh("ecommerce-SpringBoot-Angular") }],
  },
  {
    slug: "angular-spring-apps", title: "Angular + Spring Boot App Set", year: "2022", cat: ["Full-stack"],
    summary: "A set of small full stack apps: login and registration, email sending and CRUD, each with an Angular front end and a Spring Boot API.",
    highlights: ["Login and registration API with an Angular front end.", "Email sender app built on Spring Boot.", "CRUD front end and backend pair."],
    stack: ["Java", "Spring Boot", "Angular", "TypeScript"],
    repos: [{ label: "Login API", url: gh("Login-registration-API") }, { label: "Login UI", url: gh("Login-register-Angular") }, { label: "Email app", url: gh("EmailSenderAPP-Angular-SpringBoot") }, { label: "CRUD API", url: gh("crud-backend-springboot") }, { label: "CRUD UI", url: gh("CRUD-angular-frontend") }],
  },
  {
    slug: "spring-jenkins", title: "Spring Boot with Jenkins CI", year: "2023", cat: ["Cloud"],
    summary: "An experiment in building and testing a Spring Boot app with a Jenkins pipeline.",
    highlights: ["Pipeline that builds and tests on every change.", "The start of my CI/CD habits."],
    stack: ["Java", "Spring Boot", "Jenkins"], repos: [{ label: "Code", url: gh("spring-jenkins") }],
  },
  {
    slug: "go-experiments", title: "Go Experiments", year: "2022", cat: ["Backend"],
    summary: "Small Go projects while learning the language: a bookstore API and a serverless experiment.",
    highlights: ["A bookstore service in Go.", "A serverless project and a learning repo."],
    stack: ["Go"], repos: [{ label: "Bookstore", url: gh("go-bookstore") }, { label: "Serverless", url: gh("go-serverless-yt") }, { label: "Learning", url: gh("GOlearn") }],
  },
  {
    slug: "smart-healthcare", title: "Smart Healthcare", year: "2019", cat: ["College", "Full-stack"],
    summary: "A hospital management system built from scratch, with a symptom checker and a consultant feature, by a team of four.",
    highlights: ["MVC architecture with Servlets as controllers, JSP views and core Java models.", "MySQL storage for hospital data.", "Symptom checker and consultant features on top of the basics.", "Led a team of four."],
    stack: ["Java", "Servlets", "JSP", "MySQL"], repos: [{ label: "Code", url: gh("HCS") }],
  },
  {
    slug: "weddington", title: "Weddington", year: "2021", cat: ["Full-stack"],
    summary: "A matrimonial site where people search for partners by preference and talk to each other, built by a team of four that I led.",
    highlights: ["Spring Boot with Spring Data JPA.", "Thymeleaf UI that works well on small screens.", "MySQL for profiles, preferences and messages."],
    stack: ["Java", "Spring Boot", "Spring Data JPA", "Thymeleaf", "MySQL"], repos: [],
  },
];

export const videos = [
  { id: "QBBhLjPzjq4", title: "How Blinkit Delivers So Fast — It's Not the Rider", note: "The trick isn't a faster rider. It starts with a store near your house that you never notice." },
  { id: "wljQVRLyKkE", title: "Accidentally Liked an Old Instagram Photo? Can They Still See It?", note: "What happens behind the scenes when you like a photo and unlike it in a panic." },
  { id: "tETPPZ4eWQM", title: "What Really Happens When You Pay Using UPI?", note: "The full journey of ₹20, from QR scan to the shopkeeper's bank, in 6 minutes." },
];

export const moreRepos = [
  ["CMS", "College management system, PHP"], ["Timetable-Generator", "Timetable generator, HTML"], ["Django_Attendance", "Attendance app, Django"],
  ["Online_Quiz", "Online quiz, Java"], ["NewsReaderApp", "Android news app"], ["BrainTrainer", "Android game"], ["connect3", "Android app"],
  ["TextUtils-React", "React text tools"], ["NewsMonkey-React", "React news app"], ["reduxapp", "Redux practice"], ["student-crud", "Spring Boot + React CRUD"], ["DataStructures", "Java data structures"],
].map(([r, d]) => ({ name: r, desc: d, url: gh(r) }));

export const posts = [
  {
    slug: "spring-cloud-config-basics", title: "Keep configuration out of your code with Spring Cloud Config", date: "2026-12-06", read: "3 min",
    summary: "One config server, many services: how I externalise settings in Spring Boot microservices.",
    body: `When you run more than a couple of services, settings drift. A database URL changes in one place and not another, and a release breaks.

## The idea

Spring Cloud Config runs one small service that serves configuration to the others. Each service asks it for the settings that match its name and profile.

## Pointing a service at it

\`\`\`
spring:
  application:
    name: user-service
  config:
    import: "optional:configserver:http://localhost:8888"
\`\`\`

The config server reads files such as user-service-prod.yml from a Git repository, so every change is reviewed and versioned like code.

## What I check before shipping

- Secrets never live in the config repo.
- Every service has a safe default if the config server is down.
- Profiles (dev, test, prod) are the only difference between environments.`,
  },
  {
    slug: "moving-kafka-apps-between-clouds", title: "A checklist for moving Spring Boot and Kafka apps between clouds", date: "2026-12-06", read: "4 min",
    summary: "Practical notes from migrating services that depend on Kafka without losing messages.",
    body: `Moving an application is the easy part. Moving the messages it depends on is where teams get hurt.

## Before the move

- List every config value and secret the service reads, and where each one lives.
- Recreate topics with the same partition counts and retention on the new side.
- Decide how consumer group offsets will carry over, or accept a replay and make consumers idempotent.

## During the move

- Run old and new side by side first, and compare outputs.
- Switch producers before consumers, or the other way round, but never without a plan for in-flight messages.
- Keep a rollback you have actually tested.

## After the move

Run a load test on the new environment. JMeter is enough to show whether latency and resource use match what you had before.`,
  },
];
