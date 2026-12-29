export const profile = {
  name: "Vipul Raj",
  email: "vipulrajvj005@gmail.com",
  // Google Drive direct download. Update the file in Drive with "Manage versions" to keep this link.
  cv: "https://drive.google.com/uc?export=download&id=1zxnUGzZJSYLhUtfKwNqQv0zmbW3W55yj",
  linkedin: "https://www.linkedin.com/in/vipul-raj-vj/",
};

export const projects = [
  {
    slug: "bulk-customer-merge",
    title: "Bulk customer merge",
    company: "WellSky",
    metric: "4,000 orgs / run",
    summary: "Scaled customer merge with chunked batch processing.",
    tags: ["Java", "Batch processing"],
    problem: "Recursive per-record database calls caused StackOverflow errors and connection-pool exhaustion.",
    solution: "Replaced them with chunked batch processing.",
    result: "A single run now handles 4,000 organisations.",
  },
  {
    slug: "legacy-portal-retirement",
    title: "Legacy portal retirement",
    company: "WellSky",
    metric: "0 regressions",
    summary: "Moved providers to Care Management in three phases.",
    tags: ["Microservices", "Feature flags"],
    problem: "All non-subscriber providers had to move off a legacy portal before it could be retired.",
    solution: "A 3-phase rollout across 2 services, controlled by a provider-level feature flag with no-deploy rollback.",
    result: "The migration finished with 0 regressions.",
  },
  {
    slug: "distributed-scheduler",
    title: "Distributed scheduler",
    company: "WellSky",
    metric: "~24M requests / day",
    summary: "Redis-locked scheduling inside a high-traffic security service.",
    tags: ["Redis", "Distributed locking"],
    problem: "Account-recovery emails had to be unique across 4 license tiers, in a service handling about 24M requests a day.",
    solution: "A Redis-locked distributed scheduler working in resumable, database-configurable batches.",
    result: "Unique recovery emails are enforced across all 4 tiers.",
  },
  {
    slug: "settlement-automation",
    title: "Settlement automation",
    company: "Lendingkart",
    metric: "90% less manual work",
    summary: "Redesigned and automated the One-Time Settlement flow.",
    tags: ["Spring Boot", "Kafka"],
    problem: "One-Time Settlement needed manual intervention and more accurate waivers, at 500+ loans a month.",
    solution: "Automated the flow with principal, then interest, then charges allocation, and Kafka events for downstream systems.",
    result: "Manual intervention fell by 90%.",
  },
  {
    slug: "payment-tracking",
    title: "Payment tracking",
    company: "Lendingkart",
    metric: "5,000+ links / month",
    summary: "Real-time payment status from webhooks.",
    tags: ["Razorpay", "Webhooks"],
    problem: "Payment status was needed across BBPS, eNACH and payment links.",
    solution: "An event-driven tracking system built on Razorpay and Digio webhooks.",
    result: "5,000+ links a month are tracked centrally, across 3+ channels.",
  },
  {
    slug: "ucas-integration",
    title: "Faster UCAS integration",
    company: "Ellucian",
    metric: "2 min → 30 s",
    summary: "Cut integration processing time by 75%.",
    tags: ["Java", "SOAP"],
    problem: "The UCAS integration took 2 minutes to process.",
    solution: "Moved from RPC-encoded to document-literal wrapped SOAP binding.",
    result: "Processing takes 30 seconds, 75% less.",
  },
];

export const jobs = [
  {
    when: "Oct 2025 – Present", role: "Software Engineer", company: "WellSky", type: "work", domain: "Healthtech",
    points: [
      "Migrated providers off a legacy portal in 3 phases, with 0 regressions and no-deploy rollback.",
      "Scaled bulk customer merge to 4,000 organisations per run using chunked batch processing.",
      "Built a Redis-locked distributed scheduler in a security service handling ~24M requests a day.",
      "Reduced the attack surface of a HIPAA platform by securing partner secrets in GCP and removing unneeded integrations and tracking.",
      "Spoke at WellSky DevDays on agentic AI development with Claude Code.",
    ],
    tags: ["Java", "Spring Boot","Microservices", "Kafka", "Redis", "Oracle", "MongoDB", "GCP", "Kubernetes"],
  },
  {
    when: "Nov 2024 – Oct 2025", role: "Java Developer", company: "Lendingkart (Enterprise Minds)", type: "work", domain: "Fintech",
    points: [
      "Automated One-Time Settlement for 500+ loans a month, cutting manual intervention by 90%.",
      "Built waiver and settlement logic across 178K+ loans.",
      "Built real-time payment tracking on Razorpay and Digio webhooks, covering 5,000+ links a month.",
      "Designed Kafka events that keep dashboards, reports and audit systems up to date in near real time.",
    ],
    tags: ["Java", "Spring Boot", "MySQL", "Kafka", "Redis"],
  },
  {
    when: "Dec 2022 – Jul 2024", role: "Software Engineer", company: "Ellucian", type: "work", domain: "Edtech",
    points: [
      "Cut UCAS integration processing time by 75%, from 2 minutes to 30 seconds.",
      "Built and restructured 10+ admin pages for the Banner ERP with Spring MVC.",
      "Improved data access efficiency by 15% on Oracle and PostgreSQL databases with 500K+ records.",
    ],
    tags: ["Java", "Spring MVC", "Oracle", "PostgreSQL", "SOAP"],
  },
  {
    when: "2022", role: "B.E. in Electronics and Communications", company: "CMR Institute of Technology", type: "education",
    points: [], tags: [],
  },
];

export const stats = [
  { value: "~24M", label: "Daily requests in a service I built a scheduler for" },
  { value: "4,000", label: "Organisations per customer merge run" },
  { value: "90%", label: "Less manual work in loan settlements" },
];
