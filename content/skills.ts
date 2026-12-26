/** `remark` is optional. A few land better than many. */
export type Skill = { name: string; remark?: string };
export const skills: { group: string; items: Skill[] }[] = [
  { group: "Core backend", items: [{ name: "Java", remark: "My longest-running relationship with a programming language." }, { name: "Spring Boot", remark: "Configuring everything by hand builds too much character." }, { name: "Spring Security" }, { name: "Spring Data JPA" }, { name: "Hibernate" }, { name: "Spring Cloud" }] },
  { group: "Architecture", items: [{ name: "Microservices" }, { name: "Distributed systems" }, { name: "Event-driven design" }, { name: "REST APIs" }, { name: "API gateway" }, { name: "Service discovery" }] },
  { group: "Data and messaging", items: [{ name: "PostgreSQL", remark: "Where relationships actually have constraints." }, { name: "MySQL" }, { name: "Kafka" }, { name: "Avro" }, { name: "Redis", remark: "Remembering is faster than asking again." }, { name: "ShedLock" }] },
  { group: "Cloud", items: [{ name: "AWS EKS" }, { name: "Azure AKS" }, { name: "Docker", remark: "\"It works on my machine\", professionally packaged." }, { name: "Kubernetes" }] },
  { group: "Delivery and automation", items: [{ name: "GitHub Actions" }, { name: "Jenkins" }, { name: "SonarQube" }, { name: "Python", remark: "For things I got tired of doing twice." }, { name: "AI agents" }] },
  { group: "Monitoring and performance", items: [{ name: "JMeter" }, { name: "Prometheus" }, { name: "Grafana" }, { name: "ELK stack" }] },
  { group: "Also comfortable with", items: [{ name: "React" }, { name: "Angular" }, { name: "JavaScript" }, { name: "Go" }, { name: "Linux" }] },
];
