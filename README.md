# AdventureWorks Finance Portfolio

**English** | [Espanol](#espanol)

An end-to-end Business Intelligence portfolio built with the **AdventureWorks2025** sample database. This project demonstrates skills for **Data Analyst, Data Engineering, and Microsoft PL-300** roles through dimensional modeling, SQL, financial analysis, and interactive Power BI reporting.

## Project goals

- Build a reproducible mini data warehouse from AdventureWorks operational data.
- Apply SQL transformations and analytical views to support business questions.
- Design a clear star/snowflake model for Power BI.
- Develop decision-oriented reports with DAX measures and documented assumptions.
- Communicate findings through dashboards, architecture documentation, and deployment records.

## Portfolio areas

| Area | Evidence |
|---|---|
| SQL | Source exploration, DDL, transformations, analytical views, and tests |
| Power BI | Semantic model, DAX measures, report pages, and PBIP project |
| Python | Analytical notebook and supporting reproducible scripts |
| Documentation | Architecture decisions, data dictionary, diagrams, and delivery log |

## Key technical capabilities

- SQL Server / T-SQL and hierarchical data using `hierarchyid`
- Data modeling and dimensional design
- DAX measures and Power BI report development
- Python-based analysis and data preparation
- GitHub Actions for validation and automated deployment
- GitHub Pages for sanitized, public portfolio output

## Repository structure

```text
.
|-- sql/          # mini-DW exercises, DDL, transformations, and tests
|-- powerbi/      # PBIP project and reporting documentation
|-- python/       # notebooks and reproducible analysis
|-- docs/
|   |-- architecture/   # architecture diagrams and technical context
|   |-- data-dictionary/
|   |-- decisions/      # Architecture Decision Records
|   |-- assets/         # sanitized screenshots and diagrams
|   `-- bitacora/       # delivery log
`-- .github/
    `-- workflows/      # CI and deployment automation
```

## Data source

The project uses Microsoft's public [AdventureWorks2025](https://learn.microsoft.com/en-us/sql/samples/adventureworks-install-configure) sample database. No SAP or proprietary data is part of this repository.

## Technical findings

- [ADR-001: Organization-chart root and department-filter behavior](docs/decisions/0001-organizational-chart-root-and-filtering.md)

## Status

This repository is in an initial scaffold and documentation phase. SQL, data transformations, Power BI reports, notebooks, tests, CI, and public visualizations will be added as separate project milestones.

## License

The repository license will be selected before the final portfolio release.

---

## Espanol

Repositorio de portafolio de Business Intelligence construido con la base de datos de muestra **AdventureWorks2025**. El objetivo es evidenciar habilidades aplicadas para puestos de **Analista de Datos, Data Analyst, Data Engineer y preparacion para la certificacion Microsoft PL-300**.

El proyecto cubre exploracion y transformacion de datos con SQL, modelado dimensional, analisis con Python, medidas DAX, reportes en Power BI y documentacion de decisiones tecnicas. Esta enfocado en presentar un proceso completo: desde la fuente operacional hasta una vista analitica clara y reproducible.