# design-mc

Open-source data modeling tool, inspired by PowerAMC / PowerDesigner.

## Goals
- Merise support: MCD → MLD → MPD
- SQL generation for PostgreSQL, MySQL, SQL Server, Oracle (data-driven, one definition per DBMS)
- Git-friendly model files (JSON)
- Desktop app (Tauri) with `.deb` and `.rpm` packages

## Structure
- `packages/core`: metamodel, validation, transformations
- `packages/generators`: SQL generators per DBMS
- `packages/ui`: React diagram editor
- `apps/desktop`: Tauri shell
- `apps/cli`: command-line tool

## Status
Early scaffolding.

## License
GPL-3.0
