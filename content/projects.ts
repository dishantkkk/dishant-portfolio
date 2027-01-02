export type Layer = { boxes: { name: string; note?: string }[]; link?: string };
export type CaseStudy = {
  problem: string; solution: string;
  layers: Layer[]; supporting?: string[];
  decisions: { title: string; why: string; cost: string }[];
  improve: string[];
  status: string;
};
export type Project = {
  slug: string; title: string; year: string; summary: string; highlights: string[]; stack: string[];
  repos: { label: string; url: string }[];
  /** Featured projects get a case study. The rest live in the archive. */
  study?: CaseStudy; note?: string;
  image?: { src: string; alt: string; width: number; height: number; caption: string };
};

const gh = (label: string, repo: string) => ({ label, url: `https://github.com/dishantkkk/${repo}` });

export const projects: Project[] = [
  {
    slug: "debug-singh", title: "Debug Singh", year: "2027",
    summary: "A command-line detective duck that reads your stack trace and files an FIR against the bug, with a real cause and a real fix.",
    highlights: [
      "Recognises 44 common errors from Java, Spring Boot, Kafka, databases, Docker, Kubernetes, builds and the terminal.",
      "Skips the framework noise, finds the deepest \"Caused by\" and points at the first line that is yours.",
      "Runs your command, reads a log file or takes piped output, and keeps your command's exit code so scripts still work.",
      "Masks the passwords, tokens and keys it recognises before writing the report.",
      "Saves the FIR as an image to share, with an option to hide names from your code.",
      "If it doesn't know an error, it says so. A model on your own computer can take a guess, clearly marked as one.",
    ],
    stack: ["JavaScript", "Node.js 20", "SVG", "Ollama (optional)"],
    repos: [gh("Source", "debug-singh")],
    image: { src: "/debug-singh/fir-example.webp", width: 720, height: 900, alt: "An FIR card for a NullPointerException. Crime scene: OrderService.java, line 42. Main suspect: Customer.getAddress(). Verdict: Customer.getAddress() is null when this line runs.", caption: "An FIR, or First Information Report, is what the police in India write when you report a crime. Your stack trace qualifies." },
    study: {
      status: "Version 0.1, open source under the MIT License. Installed from GitHub, not on npm yet.",
      problem: "A Spring Boot stack trace can run for pages, and the two lines that matter are the deepest cause and the first line of your own code. Finding them is the same dull work every time.",
      solution: "A small command-line tool does the finding. It cleans the log, picks out the root cause, matches it against a list of known errors and explains it in plain words. The jokes are there so that you read the explanation.",
      layers: [
        { boxes: [{ name: "Your command", note: "mvn test, for example" }, { name: "Piped output", note: "docker logs" }, { name: "A log file" }], link: "text" },
        { boxes: [{ name: "Clean and redact", note: "strip colours, mask secrets" }], link: "safe text" },
        { boxes: [{ name: "Parser", note: "root cause, your first line" }, { name: "Rules", note: "44 known errors" }], link: "the case file" },
        { boxes: [{ name: "Terminal report" }, { name: "Image card", note: "PNG or SVG" }, { name: "JSON" }] },
      ],
      supporting: ["Ollama on your own computer, only for unsolved cases"],
      decisions: [
        { title: "Rules first, AI only if asked", why: "The same error gets the same answer every time, offline and instantly. No account and no API key.", cost: "Every new error has to be taught by hand." },
        { title: "Say \"I don't know\"", why: "A confident wrong fix costs more time than no fix.", cost: "Some cases stay open, which is bad for a detective's reputation." },
        { title: "Mask secrets before anything else", why: "Logs leak passwords. The report, the image and the optional model only ever get text that has been through the filter.", cost: "It works on patterns, so it's a safety net and not a guarantee." },
        { title: "Only talk to a model on this computer", why: "Logs shouldn't leave the laptop. Any address that isn't local is refused.", cost: "You need Ollama installed, and small models guess less well." },
      ],
      improve: [
        "Publish it to npm, so installing takes one command.",
        "Read stack traces from other languages. Today only Java-style traces give a crime scene.",
        "Keep the command's colours. Output is captured through a pipe, so many tools switch them off.",
        "Report more than one crime when a log contains several.",
      ],
    },
  },
  {
    slug: "task-management", title: "Task Management System", year: "2025",
    summary: "A task manager whose overdue tasks close themselves, exactly once, however many copies of the service are running.",
    highlights: [
      "JWT login, email verification, password reset and a role-based admin panel.",
      "A scheduler that closes overdue tasks under a per-task Redis lock, and logs every attempt.",
      "Tasks can also arrive as Avro events on a Kafka topic.",
      "A Jenkins pipeline that tests, waits for the SonarQube quality gate, builds the image and deploys to Kubernetes.",
      "Prometheus metrics, and JSON logs through Logstash and Elasticsearch into Grafana.",
    ],
    stack: ["Java 21", "Spring Boot 3.5", "Kafka", "Avro", "Redis", "ShedLock", "MySQL", "React", "Jenkins", "Kubernetes"],
    repos: [gh("Backend source", "task-management-backend"), gh("UI source", "task-management-ui")],
    study: {
      status: "A personal project. Working, and runs locally on Minikube. There is no public demo.",
      problem: "Closing overdue tasks on a timer is easy with one instance. Run two and both wake up at the same moment, find the same overdue task and both try to close it.",
      solution: "Every instance runs the schedule, but each task has its own lock in Redis. Whoever gets the lock closes the task. Everyone else logs that they were beaten to it and moves on.",
      layers: [
        { boxes: [{ name: "React UI", note: "Tailwind, served by nginx" }], link: "REST with a JWT" },
        { boxes: [{ name: "Task backend", note: "Spring Boot 3.5" }, { name: "Scheduler", note: "same app, on a cron" }], link: "JPA, locks and events" },
        { boxes: [{ name: "MySQL", note: "tasks, users, scheduler log" }, { name: "Redis", note: "one lock per task" }, { name: "Kafka", note: "Avro task events" }] },
      ],
      supporting: ["Jenkins and SonarQube", "Prometheus and Grafana", "Logstash and Elasticsearch"],
      decisions: [
        { title: "Lock each task, not the whole job", why: "Several instances can share a backlog, and one stuck task doesn't hold up the others.", cost: "One Redis round trip per task instead of one per run." },
        { title: "Write down every attempt", why: "Each try is saved with the host name, the times and the result, so \"why didn't this close?\" has an answer in a table.", cost: "The log table grows with every run and needs a clean-up policy." },
        { title: "Avro for Kafka events", why: "The schema is a contract. A producer can't quietly change the shape of an event.", cost: "A schema registry to run, for what is still a small system." },
        { title: "Let the quality gate stop the pipeline", why: "If SonarQube says no, nothing gets built or deployed.", cost: "Slower builds, and the occasional argument with a linter." },
      ],
      improve: [
        "Remove the debugging code that lists every Redis key on each lock attempt. KEYS * blocks Redis while it scans, which is the opposite of what a lock store needs.",
        "Fetch overdue tasks in pages rather than all at once.",
        "Make the Kafka consumer idempotent, so a redelivered event can't create the same task twice.",
        "Send events that can't be processed to a dead-letter topic. Today they are logged and skipped.",
      ],
    },
  },
  {
    slug: "microservices-ecommerce", title: "Microservices E-commerce", year: "2023",
    summary: "Placing an order across five services, and what happens when one of them stops answering.",
    highlights: [
      "Product, order, inventory and notification services behind a Spring Cloud Gateway.",
      "The order service checks stock through OpenFeign, wrapped in a Resilience4j circuit breaker.",
      "Order events go to the notification service over RabbitMQ.",
      "Keycloak issues the tokens, and the order service passes them along to inventory.",
      "Central config, secrets in HashiCorp Vault and tracing with Zipkin.",
    ],
    stack: ["Java 17", "Spring Boot 3.1", "Spring Cloud", "Resilience4j", "Keycloak", "MongoDB", "MySQL", "RabbitMQ", "Vault", "Zipkin"],
    repos: [gh("Services source", "microservices-ecommerce"), gh("Config source", "config-server")],
    study: {
      status: "A learning project. The notification service prints the email instead of sending it.",
      problem: "I wanted to use the distributed-systems patterns together rather than read about them one at a time. Placing an order needs most of them.",
      solution: "The gateway checks the token and routes the request. The order service asks inventory about stock through a circuit breaker, saves the order, then publishes an event so nobody waits for the notification.",
      layers: [
        { boxes: [{ name: "Client", note: "token from Keycloak" }], link: "HTTPS with a JWT" },
        { boxes: [{ name: "API gateway", note: "checks the token" }], link: "routes found through Eureka" },
        { boxes: [{ name: "Product service", note: "MongoDB" }, { name: "Order service", note: "MySQL" }], link: "order calls inventory: OpenFeign and circuit breaker" },
        { boxes: [{ name: "Inventory service", note: "MySQL" }], link: "order publishes an event: RabbitMQ" },
        { boxes: [{ name: "Notification service", note: "consumes order events" }] },
      ],
      supporting: ["Eureka", "Config server", "Vault", "Zipkin"],
      decisions: [
        { title: "Synchronous stock check, asynchronous notification", why: "You need to know about stock before saying yes. Nobody needs the email before the page loads.", cost: "Orders now depend on inventory being up, hence the circuit breaker." },
        { title: "Fail closed when inventory is down", why: "The fallback treats unknown stock as no stock. Refusing an order beats selling something that isn't there.", cost: "The customer reads \"out of stock\" when the truth is \"we can't check\"." },
        { title: "Forward the caller's token between services", why: "Inventory can authorise the real user, not just trust the order service.", cost: "The token has to survive a thread change inside the circuit breaker, which took its own executor." },
      ],
      improve: [
        "Use the outbox pattern. Saving the order and publishing the event are two separate steps, so a crash in between loses the notification.",
        "Reserve stock instead of only checking it. Two orders can both see the last item, which is the exact problem in the playground on the home page.",
        "Check all items in one call. Right now each line item is its own request.",
        "Return a proper 503 when inventory is unreachable, not \"out of stock\".",
      ],
    },
  },
  {
    slug: "saas-crm-billing", title: "SaaS CRM and Billing Platform", year: "2025",
    summary: "The foundation of a multi-service SaaS backend: gateway, auth, users, discovery and config. The CRM and billing parts are still ahead.",
    highlights: [
      "A gateway that rejects requests without a valid JWT before they reach a service.",
      "Separate auth and user services, each with its own database.",
      "Services find each other through Eureka and read settings from a Git-backed config server.",
      "Next on the roadmap: customers and leads, invoicing, billing and an AI assistant.",
    ],
    stack: ["Java 21", "Spring Boot 3.4", "Spring Cloud Gateway", "Eureka", "Spring Cloud Config", "MySQL"],
    repos: [gh("Gateway source", "gateway-service"), gh("Auth source", "auth-service"), gh("User source", "user-service"), gh("Discovery source", "discovery-service"), gh("Config source", "config-service")],
    study: {
      status: "In progress. The platform services exist. CRM, invoicing, billing and the AI assistant are not built yet.",
      problem: "A CRM with billing touches logins, customers, money and settings. I wanted those boundaries in place before writing features that blur them.",
      solution: "Five small Spring Boot services. The gateway is the only way in, checks each token and routes by path. Behind it, auth and users own their data and don't share tables.",
      layers: [
        { boxes: [{ name: "Client" }], link: "HTTPS" },
        { boxes: [{ name: "Gateway", note: "JWT filter, runs first" }], link: "/auth and /users" },
        { boxes: [{ name: "Auth service", note: "register, login, issue JWT" }, { name: "User service", note: "profiles" }], link: "JPA" },
        { boxes: [{ name: "authdb", note: "MySQL" }, { name: "userdb", note: "MySQL" }] },
      ],
      supporting: ["Eureka discovery", "Config server backed by Git"],
      decisions: [
        { title: "Check tokens at the gateway", why: "Bad requests stop at the door, and there is one place to get the check right.", cost: "Services trust the network behind the gateway, so that network has to be closed." },
        { title: "One database per service", why: "Auth can change its schema without asking anyone.", cost: "No joins across services. Anything that needs both has to ask twice." },
        { title: "Config in its own Git repository", why: "Every settings change is reviewed and versioned like code.", cost: "One more service that has to be up before the others start." },
      ],
      improve: [
        "Read the signing key from one shared secret in both the auth service and the gateway.",
        "Sign tokens with an RSA key pair, so the gateway can verify them without being able to create them.",
        "Pass the user's identity downstream from the gateway, so services don't decode the token again.",
        "Add integration tests that go through the gateway, then start on customers and invoicing.",
      ],
    },
  },
  {
    slug: "authenticated-app", title: "Spring Security 6 Auth Starter", year: "2023",
    summary: "Stateless JWT authentication with Spring Security 6, using RSA-signed tokens and role-based access.",
    highlights: ["Register and login endpoints that return a signed JWT.", "RSA key pair generated at startup, verified through the OAuth2 resource server.", "User endpoints for USER and ADMIN, admin endpoints for ADMIN only."],
    stack: ["Java 17", "Spring Boot 3", "Spring Security 6", "JWT"], repos: [gh("Source", "AuthenticatedApp")],
  },
  {
    slug: "blog-app", title: "Blog Application", year: "2023",
    summary: "A Spring Boot blogging API with JWT auth and Swagger docs, and a React front end.",
    highlights: ["Users, categories, posts and comments with full CRUD.", "Validation and a global exception handler.", "Image upload, search, paging and sorting.", "Swagger docs and separate dev and prod profiles."],
    stack: ["Java", "Spring Boot", "Spring Security", "JWT", "MySQL", "React"], repos: [gh("API source", "blog-app-api"), gh("UI source", "blog-app-ui")],
  },
  {
    slug: "spring-jenkins", title: "Spring Boot with Jenkins CI", year: "2023",
    summary: "Building and testing a Spring Boot app with a Jenkins pipeline.",
    highlights: ["Pipeline that builds and tests on every change.", "The start of my CI/CD habits."],
    stack: ["Java", "Spring Boot", "Jenkins"], repos: [gh("Source", "spring-jenkins")],
  },
  {
    slug: "exam-portal", title: "Online Exam Portal", year: "2022",
    summary: "An online exam portal built with Spring Boot and Angular.",
    highlights: ["Angular front end for exam takers and admins.", "Spring Boot API for exams, questions and results."],
    stack: ["Java", "Spring Boot", "Angular"], repos: [gh("Backend source", "exam-portal-SpringBoot-Angular")], note: "Only the backend is on GitHub.",
  },
  {
    slug: "ecommerce-angular", title: "E-commerce with Angular", year: "2022",
    summary: "A shopping application with an Angular storefront and a Spring Boot backend.",
    highlights: ["Product browsing and cart flow in Angular.", "Backend API in Spring Boot."],
    stack: ["Java", "Spring Boot", "Angular"], repos: [gh("Backend source", "ecommerce-SpringBoot-Angular")], note: "Only the backend is on GitHub.",
  },
  {
    slug: "angular-spring-apps", title: "Angular and Spring Boot App Set", year: "2022",
    summary: "Small full stack apps: login and registration, email sending and CRUD.",
    highlights: ["Login and registration API with an Angular front end.", "Email sender app built on Spring Boot.", "CRUD front end and backend pair."],
    stack: ["Java", "Spring Boot", "Angular", "TypeScript"],
    repos: [gh("Login API", "Login-registration-API"), gh("Login UI", "Login-register-Angular"), gh("Email app", "EmailSenderAPP-Angular-SpringBoot"), gh("CRUD API", "crud-backend-springboot"), gh("CRUD UI", "CRUD-angular-frontend")],
  },
  {
    slug: "go-experiments", title: "Go Experiments", year: "2022",
    summary: "Small projects from learning Go: a bookstore API and a serverless experiment.",
    highlights: ["A bookstore service in Go.", "A small serverless project."],
    stack: ["Go"], repos: [gh("Bookstore", "go-bookstore"), gh("Serverless", "go-serverless-yt")],
  },
  {
    slug: "weddington", title: "Weddington", year: "2021",
    summary: "A matrimonial site with search by preference and messaging, built by a team of four that I led.",
    highlights: ["Spring Boot with Spring Data JPA.", "Thymeleaf UI that works well on small screens.", "MySQL for profiles, preferences and messages."],
    stack: ["Java", "Spring Boot", "Spring Data JPA", "Thymeleaf", "MySQL"], repos: [], note: "Built at Cognizant, so the code isn't public.",
  },
  {
    slug: "smart-healthcare", title: "Smart Healthcare", year: "2019",
    summary: "A hospital management system with a symptom checker and a consultant feature, by a team of four.",
    highlights: ["MVC with Servlets, JSP views and core Java models.", "MySQL storage for hospital data.", "Symptom checker and consultant features."],
    stack: ["Java", "Servlets", "JSP", "MySQL"], repos: [], note: "A 2019 college project. The code is kept private.",
  },
];

export const featured = projects.filter((p) => p.study);
export const archive = projects.filter((p) => !p.study);

export const moreRepos = ["Timetable-Generator", "Online_Quiz", "NewsReaderApp", "BrainTrainer", "connect3", "TextUtils-React", "NewsMonkey-React", "reduxapp", "student-crud", "DataStructures"]
  .map((name) => ({ name, url: `https://github.com/dishantkkk/${name}` }));
