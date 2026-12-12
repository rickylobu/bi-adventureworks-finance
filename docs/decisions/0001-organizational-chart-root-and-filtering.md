# ADR-001: Synthetic Root and Filter Behavior in the Organizational Chart

**English** | [Espanol](#espanol)

- **Status:** Accepted
- **Date:** 2026-12-12
- **Scope:** `HumanResources.vEmployeeOrganizationChart` view and organizational chart visual

## Context

The AdventureWorks employee hierarchy is represented by `OrganizationNode`, a column based on `hierarchyid`. The root record of the organizational chart has no direct parent, and there may be more than one top-level node if the hierarchical data is interpreted strictly.

When incorporating this view into Power BI, this structure can result in:

- multiple visible roots;
- incomplete paths when applying filters or slicers by department or direct manager;
- ambiguous relationships between the top level and the rest of the employees.

The view must support an organizational chart visual where the CEO is the sole visible root element, while ensuring that employees maintain a parent-child relationship that is functional for Power BI.

## Decision

A synthetic row is created with `EmployeeID = 0` and `OrganizationNode = '/'`, labeled as `Adventure Works`. This row serves as a presentation root and does not represent an actual employee.

The view links the employee with `EmployeeID = 1` to this synthetic node, designating them as the CEO. Other employees retain their `ManagerEmployeeID`—or, in the context of the model used, their immediate predecessor within the `OrganizationNode` hierarchy.

The synthetic root also provides a stable identifier to replace the CEO’s null parent, preventing department-based filters from inadvertently removing the primary trunk of the organizational chart.

## Considerations for Filters

The organizational chart is protected against issues arising from local filters through the following rules:

- Department filters apply to the visible employees;
- The synthetic node remains available as a root context;
- The visual component must not interpret isolated hierarchical levels as new, independent trunks.
- If it is necessary to hide the synthetic root in a view or measure, it can be identified by `EmployeeID = 0`.

When a filter removes the CEO or an intermediate supervisor, the hierarchical model may continue to show an incomplete path. This behavior is consistent with data filtering and is not corrected by silently overriding the filters. The report should display a note or status indicator whenever the filtered context does not preserve a complete organizational chart.

## Consequences

### Positive

- There is a single visible root;
- The CEO is shown as a subordinate of "Adventure Works";
- The structure can be used as organizational chart data in Power BI;
- The table includes separate fields for employee, parent, manager, department, and level.

### Risks and Mitigations

- `EmployeeID = 0` does not correspond to a real entity: document this and exclude it from human resources metrics.
- The parent-child link may be broken if intermediate employees are filtered out: retain the synthetic root and display a warning in the report.
- The hierarchical path may depend on the current content of `OrganizationNode`: validate the continuity of the chain before publishing.

## Assumptions

- The employee with ID 1 is assumed to be Ken Sanchez, holding the highest visible authority.
- The departments in the report correspond to the active history in `EmployeeDepartmentHistory`.
- The organizational chart uses the synthetic hierarchy for presentation purposes, not as transactional data.

## Associated Implementation

The view used is `HumanResources.vEmployeeOrganizationChart`. The employee relationship is based on `OrganizationNode.GetAncestor(1)`, and the synthetic root relationship is managed within the view.

## Pending Validation

- Confirm the complete visualization when no filters are applied;
- Test slicers by department;
- Test filters by direct manager;
- Verify that `EmployeeID = 0` does not appear in workforce KPIs;
- Validate the behavior of the path when intermediate nodes are filtered out.

---

# Espanol

# ADR-001: Raiz sintetica y comportamiento de filtros en el organigrama

- **Estado:** Aceptada
- **Fecha:** 2026-12-12
- **Alcance:** Vista `HumanResources.vEmployeeOrganizationChart` y visual de organigrama

## Contexto

La jerarquia de empleados de AdventureWorks se representa con `OrganizationNode`, una columna basada en `hierarchyid`. El registro raiz del organigrama no tiene un padre directo y puede haber mas de un nodo de nivel superior si se interpreta exclusivamente el dato jerarquico.

Al agregar la vista para Power BI, esta estructura puede producir:

- mas de una raiz visible;
- rutas incompletas al aplicar filtros o segmentaciones por departamento o jefe directo;
- relaciones ambiguas entre el nivel superior y el resto de empleados.

La vista necesita apoyar un organigrama visual en el que el CEO sea el unico elemento raiz visible y los empleados conserven una relacion padre-hijo util para Power BI.

## Decision

Se crea una fila sintetica con `EmployeeID = 0` y `OrganizationNode = '/'`, identificada como `Adventure Works`. Esta fila actua como raiz de presentacion y no representa un empleado real.

La vista vincula al empleado con ID 1 al nodo sintetico como CEO. Los demas empleados conservan su `ManagerEmployeeID` o, en el caso del modelo utilizado, su antecesor inmediato en `OrganizationNode`.

La raiz sintetica tambien permite reemplazar el padre nulo del CEO por un identificador estable y evita que un filtro de departamento elimine al tronco esperado del organigrama.

## Consideraciones para filtros

El organigrama se protege para filtros locales con las siguientes reglas:

- el filtro de departamento se aplica a los empleados visibles;
- el nodo sintetico puede permanecer disponible como contexto raiz;
- el control visual no debe interpretar los niveles jerarquicos aislados como nuevos troncos;
- si se requiere ocultar la raiz sintetica en una vista o medida, esta se identifica por `EmployeeID = 0`.

Cuando un filtro elimina al CEO o a un supervisor intermedio, el modelo jerarquico puede seguir mostrando una ruta incompleta. Este comportamiento es consistente con el filtrado de datos y no se corrige anulando silenciosamente los filtros. El informe debe mostrar una nota o estado cuando el contexto filtrado no conserva un organigrama completo.

## Consecuencias

### Positivas

- existe una unica raiz visible;
- el CEO se muestra como subordinado de Adventure Works;
- la estructura puede usarse como datos de organigrama en Power BI;
- la tabla tiene campos separados para empleado, padre, jefe, departamento y nivel.

### Riesgos y mitigaciones

- `EmployeeID = 0` no corresponde a una entidad real: documentarlo y excluirlo de metricas de recursos humanos.
- El enlace padre-hijo puede romperse si se filtran empleados intermedios: mantener la raiz sintetica y mostrar una advertencia en el informe.
- La ruta jerarquica puede depender del contenido actual de `OrganizationNode`: validar la continuidad de la cadena antes de publicar.

## Supuestos

- Se considera que el empleado con ID 1 es Ken Sanchez y ocupa la maxima autoridad visible.
- Los departamentos del reporte corresponden al historial activo de `EmployeeDepartmentHistory`.
- El organigrama usa la jerarquia sintetica para presentacion, no como dato transaccional.

## Implementacion asociada

La vista utilizada es `HumanResources.vEmployeeOrganizationChart`. Su relacion de empleados se basa en `OrganizationNode.GetAncestor(1)` y la relacion sintetica raiz se controla dentro de la vista.

## Validacion pendiente

- confirmar la visualizacion completa sin filtros;
- probar segmentaciones por departamento;
- probar filtros por jefe directo;
- verificar que `EmployeeID = 0` no aparezca en KPIs de plantilla;
- validar el comportamiento de la ruta al filtrar nodos intermedios.
