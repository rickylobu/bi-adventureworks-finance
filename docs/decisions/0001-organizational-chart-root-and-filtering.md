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
