window.portfolioContent = {
  ru: {
    name: "Константин Сермяжко",
    role: "Senior QA Automation Engineer",
    intro: "Помогаю командам находить ошибки до релиза. Проектирую автоматизацию на Python и создаю инструменты, с которыми проще проверять сложные сценарии и разбираться в сбоях.",
    stages: [
      {
        name: "Белорусско-Российский университет",
        period: "Выпуск 2022",
        role: "Бакалавр, информатика и вычислительная техника",
        body: "Пробовал разные языки программирования и выбирал направление для первой работы.",
        tools: "Python · JavaScript · C#"
      },
      {
        name: "EPAM Systems",
        period: "Март — апрель 2022",
        role: "Стажировка по фронтенд-разработке",
        body: "Разрабатывал учебные приложения на React и отлаживал их в браузере.",
        tools: "JavaScript · React · Firebase"
      },
      {
        name: "IntexSoft",
        period: "Май 2022 — октябрь 2024",
        role: "QA Engineer",
        body: "Начал с ручного тестирования, освоил автоматизацию и отвечал за качество проектов и их автотесты.",
        tools: "Python · pytest · Selenium · GitHub Actions",
        mix: "80% ручного тестирования · 20% автоматизации"
      },
      {
        name: "FinTech IQ",
        period: "С ноября 2024",
        role: "Senior QA Automation Engineer",
        body: "Отвечаю за качество CRM и основного продукта. Автоматизирую проверки интеграций, создаю инструменты для QA. Изучаю агентную инженерию и тестирование с ИИ-агентами.",
        tools: "Python · pytest · Selenium · GitLab CI · Test IT",
        mix: "60% автоматизации · 40% ручного тестирования"
      }
    ],
    achievements: [
      {
        title: "Проектирую автоматизацию с нуля",
        body: "Для CRM построил проект на Python и pytest. Перенёс проверки бизнес-правил на уровень API, а в браузере оставил сценарии, где важно проверить сам интерфейс."
      },
      {
        title: "Развиваю инструменты тестирования",
        body: "Создал для QA-команды генератор тестовых клиентов. Коллега выбирает нужное состояние в веб-форме и получает готовые данные для проверки."
      },
      {
        title: "Внедряю ИИ в работу QA",
        body: "Разрабатываю MCP-серверы для поиска по логам и требованиям. Использую агентов для разработки и ревью автотестов, начинаю привлекать их к проверкам на стенде."
      },
      {
        title: "Делаю результаты прогонов понятными",
        body: "Связал CI с Test IT. Из отчёта команда видит, на каком шаге упал тест, и может сразу открыть лог, скриншот или запись прогона."
      }
    ],
    skills: [
      {
        title: "Архитектура автотестов",
        body: "Проектирую фреймворки с отдельными слоями для подготовки данных, действий и проверок. Выбираю уровень по пирамиде тестирования. Бизнес-правила проверяю через API, ключевые пользовательские пути — через UI.",
        tools: "Python · pytest · Selenium · Playwright · Page Object Model"
      },
      {
        title: "API и интеграции",
        body: "Проектирую сквозные проверки на стыках сервисов. Прослеживаю операцию от API-запроса через очередь сообщений до изменений в данных.",
        tools: "REST API · JSON · Requests · Postman · Kafka · RabbitMQ"
      },
      {
        title: "CI/CD и окружения",
        body: "Настраиваю запуски по расписанию и триггерам CI. Распределяю тесты по параллельным воркерам и изолирую их данные, чтобы проверки не мешали друг другу.",
        tools: "Git · GitLab CI · GitHub Actions · Docker · Kubernetes · Linux"
      },
      {
        title: "Базы и тестовые данные",
        body: "Моделирую состояния клиента через API и seed. Обеспечиваю воспроизводимые предусловия и очищаю только записи, созданные конкретным тестом.",
        tools: "SQL · PostgreSQL · MongoDB · Oracle"
      },
      {
        title: "Диагностика и отчёты",
        body: "Разрабатываю автоматический разбор логов после падения автотестов. Агент собирает события по операции, а я сверяю предполагаемую причину с данными прогона.",
        tools: "Grafana · Kibana · Test IT · Allure Report"
      },
      {
        title: "ИИ-инструменты",
        body: "Проектирую MCP-инструменты, задаю агентам контекст и критерии проверки. Их выводы сверяю с требованиями, кодом и поведением системы.",
        tools: "MCP · LLM"
      },
      {
        title: "Командная работа",
        body: "Обучаю младших QA-инженеров автоматизации. На ревью разбираю с коллегами выбор уровня проверки, подготовку данных и причины нестабильных тестов.",
        tools: "Atlassian Jira · Agile · Kanban"
      },
      {
        title: "Тест-дизайн и ручное тестирование",
        body: "Выбираю сценарии по риску для пользователя и бизнеса. Проверяю пограничные состояния и использую ручное исследование, чтобы определить, какие проверки стоит автоматизировать.",
        tools: "Функциональное · Интеграционное · Модульное · Регрессионное · Smoke · E2E"
      }
    ],
    contact: {
      email: "kostyasermyazhko1@gmail.com",
      telegram: "@DireWork"
    }
  },
  en: {
    name: "Konstantin Sermyazhko",
    role: "Senior QA Automation Engineer",
    intro: "I help teams catch bugs before release. I design test automation in Python and build tools that make complex scenarios easier to test and failures easier to explain.",
    stages: [
      {
        name: "Belarusian-Russian University",
        period: "Class of 2022",
        role: "Bachelor’s degree in Computer Science and Engineering",
        body: "I tried different programming languages while figuring out where to start my career.",
        tools: "Python · JavaScript · C#"
      },
      {
        name: "EPAM Systems",
        period: "Mar – Apr 2022",
        role: "Frontend development internship",
        body: "I built practice apps in React and debugged them in the browser.",
        tools: "JavaScript · React · Firebase"
      },
      {
        name: "IntexSoft",
        period: "May 2022 – Oct 2024",
        role: "QA Engineer",
        body: "I started in manual testing, learned automation and took ownership of project quality and automated tests.",
        tools: "Python · pytest · Selenium · GitHub Actions",
        mix: "80% manual testing · 20% automation"
      },
      {
        name: "FinTech IQ",
        period: "Nov 2024 – present",
        role: "Senior QA Automation Engineer",
        body: "I own quality for the CRM and the core product. I automate integration checks and build QA tools. I’m exploring agent engineering and testing with AI agents.",
        tools: "Python · pytest · Selenium · GitLab CI · Test IT",
        mix: "60% automation · 40% manual testing"
      }
    ],
    achievements: [
      {
        title: "Building automation from scratch",
        body: "I built a CRM test suite in Python with pytest. I moved business-rule checks to the API and kept browser tests for scenarios where the interface matters."
      },
      {
        title: "Building tools for the QA team",
        body: "I built a test customer generator. A tester selects the customer state in a web form and gets data ready for the scenario."
      },
      {
        title: "Putting AI to work in QA",
        body: "I build MCP servers to search logs and requirements. I use agents to write and review automated tests and am starting to use them for testing in a live test environment."
      },
      {
        title: "Making test results actionable",
        body: "I connected CI to Test IT. The report shows the step that failed and links the team directly to the relevant log, screenshot or run recording."
      }
    ],
    skills: [
      {
        title: "Test automation architecture",
        body: "I design test frameworks with separate layers for data setup, actions and assertions. I apply the test pyramid by checking business rules through APIs and critical user journeys through the UI.",
        tools: "Python · pytest · Selenium · Playwright · Page Object Model"
      },
      {
        title: "APIs and integrations",
        body: "I design end-to-end checks across service boundaries, following a transaction from the API request through the message queue to the resulting database changes.",
        tools: "REST API · JSON · Requests · Postman · Kafka · RabbitMQ"
      },
      {
        title: "CI/CD and environments",
        body: "I configure scheduled and event-triggered CI runs. I distribute tests across parallel workers and isolate their data so that tests can run independently.",
        tools: "Git · GitLab CI · GitHub Actions · Docker · Kubernetes · Linux"
      },
      {
        title: "Databases and test data",
        body: "I set up customer states through APIs and database seeding. Each test starts from reproducible conditions and cleans up only the records it created.",
        tools: "SQL · PostgreSQL · MongoDB · Oracle"
      },
      {
        title: "Diagnostics and reporting",
        body: "I’m developing automated log analysis for failing tests. An agent gathers events for the transaction, and I check the proposed cause against the evidence from the run.",
        tools: "Grafana · Kibana · Test IT · Allure Report"
      },
      {
        title: "AI tools",
        body: "I design MCP tools and give agents the context and criteria for each task. I verify their findings against requirements, code and observed behaviour.",
        tools: "MCP · LLM"
      },
      {
        title: "Teamwork",
        body: "I teach test automation to junior QA engineers. In code reviews, I work with teammates on test scope, data setup and the causes of flaky tests.",
        tools: "Atlassian Jira · Agile · Kanban"
      },
      {
        title: "Test design and manual testing",
        body: "I prioritise scenarios by risk to users and the business. I explore edge cases manually to decide which checks belong in the regression suite.",
        tools: "Functional · Integration · Unit · Regression · Smoke · E2E"
      }
    ],
    contact: {
      email: "kostyasermyazhko1@gmail.com",
      telegram: "@DireWork"
    }
  }
};
