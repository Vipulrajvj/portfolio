import { FaDatabase, FaJava } from "react-icons/fa6";
import { SiApachekafka, SiClaude, SiDocker, SiElasticsearch, SiGit, SiGooglecloud, SiGrafana, SiHibernate, SiJenkins, SiJunit5, SiKubernetes, SiMongodb, SiMysql, SiNewrelic, SiPostgresql, SiPython, SiRedis, SiSpringboot } from "react-icons/si";

export const skills = [
  { name: "Java", note: "Main language", icon: FaJava, color: "#f89820" },
  { name: "Spring Boot", note: "Backend framework", icon: SiSpringboot, color: "#6db33f" },
  { name: "Hibernate", note: "ORM", icon: SiHibernate, color: "#bcae79" },
  { name: "Python", note: "Language", icon: SiPython, color: "#5a9fd4" },
  { name: "Kafka", note: "Event streaming", icon: SiApachekafka, color: "#e4e4e7" },
  { name: "Redis", note: "Caching and locks", icon: SiRedis, color: "#ff4438" },
  { name: "Oracle", note: "SQL and PL/SQL", icon: FaDatabase, color: "#f8694d" },
  { name: "MySQL", note: "Relational database", icon: SiMysql, color: "#5d9bc7" },
  { name: "PostgreSQL", note: "Relational database", icon: SiPostgresql, color: "#699eca" },
  { name: "MongoDB", note: "NoSQL database", icon: SiMongodb, color: "#47a248" },
  { name: "Elasticsearch", note: "Search engine", icon: SiElasticsearch, color: "#00bfb3" },
  { name: "Google Cloud", note: "GCP and GKE", icon: SiGooglecloud, color: "#4285f4" },
  { name: "Kubernetes", note: "Orchestration", icon: SiKubernetes, color: "#5b8def" },
  { name: "Docker", note: "Containers", icon: SiDocker, color: "#2496ed" },
  { name: "Jenkins", note: "CI/CD", icon: SiJenkins, color: "#e06c6c" },
  { name: "Git", note: "Version control", icon: SiGit, color: "#f05032" },
  { name: "JUnit", note: "Testing", icon: SiJunit5, color: "#25a162" },
  { name: "New Relic", note: "Monitoring", icon: SiNewrelic, color: "#1ce783" },
  { name: "Grafana", note: "Dashboards", icon: SiGrafana, color: "#f46800" },
  { name: "Claude Code", note: "Agentic AI development", icon: SiClaude, color: "#d97757" },
];
