# SQL scripts: AdventureWorks HR exploration

Source: three user-supplied SSMS files (`querysHR.sql`, `person_department.sql`, `vEmployeeOrganizationChart.sql`).

## Execution order
1. `ddl/vEmployeeOrganizationChart.sql` creates/replaces the view.
2. `exploration/` contains read-only source investigations.
3. `transformations/` contains analytic aggregations (read-only SELECT statements).
4. `tests/` contains integrity and reconciliation checks; run after creating the view.

## Data contract
- Database: `AdventureWorks2025`.
- The view has one artificial root (`EmployeeID = 0`), excluded from headcounts.
- Source-derived `OriginalManagerEmployeeID` is distinct from visual `ParentEmployeeID`.
- `CurrentFlag` indicates employment status; ended department assignments do not imply termination.
- Department assignment is selected using latest active StartDate and DepartmentID tie-break.
- A department slicer in Power BI can remove ancestors from the visual's input; a clean SQL view alone does not prevent Akvelon warnings.

## Known validation results (user supplied, not rerun here)
- Real employees: 290; duplicate employee IDs: 0; missing effective parents: 0; detected cycles: 0.
- Employees without source-derived manager: 7 (IDs 1, 2, 16, 25, 234, 263, 273).
- Active employees: 290; former employees: 0; employees with ended department history: 5.

## Caveats
- CEO is identified by job title and the lowest ID if duplicates exist. Test for exactly one CEO before deploying.
- `OrganizationLevel` reflects source hierarchy, adjusted for the artificial root; it is not effective reconstructed depth.
- The original attachment included an earlier view version; this package retains only the later version.
- Scripts were organized and reviewed statically, not executed against SQL Server.
