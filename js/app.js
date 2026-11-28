const translations = {
  "pt-BR": {
    pageTitle: "César Rodrigues de Sousa | Tech Lead & Engenheiro de Software",
    description:
      "Portfólio de César Rodrigues de Sousa, Tech Lead e Engenheiro de Software Sênior especialista em .NET, arquitetura distribuída e cloud.",
    role: "Tech Lead & Engenheiro de Software Sênior",
    location_label: "Local:",
    phone_label: "Telefone:",
    github_button: "Ver projetos no GitHub",
    hero_tag: "Tech Lead • .NET • Arquitetura Distribuída",
    hero_title: "Transformando sistemas críticos em plataformas escaláveis",
    hero_text:
      "Mais de 12 anos entregando software de alta performance com foco em arquitetura, confiabilidade, observabilidade e evolução contínua de produto.",
    summary_title: "Resumo profissional",
    summary_text_1:
      "Especialista em Engenharia de Software com forte atuação em .NET (legado ao .NET 10), microsserviços, APIs e sistemas distribuídos.",
    summary_text_2:
      "Experiência com Clean Architecture, Hexagonal, CQRS, Event-Driven, Azure/AWS, Kubernetes, Docker e integração de soluções com IA.",
    stack_title: "Stack principal",
    experience_title: "Experiência profissional",
    senior_dev_analyst: "Analista Desenvolvedor Sênior",
    exp_softtek_1:
      "Liderança técnica em projetos críticos e definição de padrões arquiteturais.",
    exp_softtek_2:
      "Arquitetura e sustentação de microsserviços com .NET Core, TypeScript e Next.js.",
    exp_softtek_3: "Implementação de resiliência com Outbox, Retry, DLQ e Idempotência.",
    exp_nexo_1: "Modernização de sistemas legados para APIs REST de alta disponibilidade.",
    exp_nexo_2:
      "Integração assíncrona com RabbitMQ para desacoplamento de fluxos críticos.",
    exp_nexo_3:
      "Otimização de bancos Oracle (PL/SQL) e SQL Server (T-SQL) em cenários de alto volume.",
    education_title: "Formação",
    education_degree: "Bacharelado em Ciência da Computação",
    education_school: "Universidade Plínio Leite (2014)",
    cert_title: "Certificação",
    english_level_label: "Inglês:",
    english_level: "Intermediário",
    tools_title: "Ferramentas e ecossistema"
  },
  en: {
    pageTitle: "César Rodrigues de Sousa | Tech Lead & Software Engineer",
    description:
      "Portfolio of César Rodrigues de Sousa, Tech Lead and Senior Software Engineer focused on .NET, distributed architecture and cloud.",
    role: "Tech Lead & Senior Software Engineer",
    location_label: "Location:",
    phone_label: "Phone:",
    github_button: "View projects on GitHub",
    hero_tag: "Tech Lead • .NET • Distributed Architecture",
    hero_title: "Turning critical systems into scalable platforms",
    hero_text:
      "Over 12 years delivering high-performance software with focus on architecture, reliability, observability and continuous product evolution.",
    summary_title: "Professional summary",
    summary_text_1:
      "Software Engineering specialist with strong experience in .NET (legacy to .NET 10), microservices, APIs and distributed systems.",
    summary_text_2:
      "Hands-on with Clean Architecture, Hexagonal, CQRS, Event-Driven, Azure/AWS, Kubernetes, Docker and AI solution integration.",
    stack_title: "Core stack",
    experience_title: "Professional experience",
    senior_dev_analyst: "Senior Software Engineer",
    exp_softtek_1:
      "Technical leadership in critical projects and definition of architecture standards.",
    exp_softtek_2:
      "Design and support of microservices with .NET Core, TypeScript and Next.js.",
    exp_softtek_3: "Resilience implementation with Outbox, Retry, DLQ and Idempotency.",
    exp_nexo_1:
      "Modernization of legacy systems into highly available REST APIs.",
    exp_nexo_2:
      "Asynchronous integration with RabbitMQ for critical workflow decoupling.",
    exp_nexo_3:
      "Performance tuning for Oracle (PL/SQL) and SQL Server (T-SQL) in high-volume scenarios.",
    education_title: "Education",
    education_degree: "Bachelor's degree in Computer Science",
    education_school: "Universidade Plínio Leite (2014)",
    cert_title: "Certification",
    english_level_label: "English:",
    english_level: "Intermediate",
    tools_title: "Tools and ecosystem"
  }
};

const langButtons = document.querySelectorAll(".lang-btn");
const translatableNodes = document.querySelectorAll("[data-i18n]");
const descriptionMeta = document.querySelector('meta[name="description"]');

function applyLanguage(lang) {
  const current = translations[lang] || translations["pt-BR"];

  translatableNodes.forEach((node) => {
    const key = node.dataset.i18n;
    if (current[key]) {
      node.textContent = current[key];
    }
  });

  document.documentElement.lang = lang;
  document.title = current.pageTitle;
  if (descriptionMeta) {
    descriptionMeta.setAttribute("content", current.description);
  }

  langButtons.forEach((button) => {
    button.classList.toggle("active", button.dataset.lang === lang);
  });

  localStorage.setItem("portfolio-language", lang);
}

langButtons.forEach((button) => {
  button.addEventListener("click", () => {
    applyLanguage(button.dataset.lang);
  });
});

applyLanguage(localStorage.getItem("portfolio-language") || "pt-BR");
