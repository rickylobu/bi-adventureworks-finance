-- Project: bi-adventureworks-finance
-- Database: AdventureWorks2025
-- Domain: Human Resources
-- Run in SSMS against the AdventureWorks2025 sample database.
USE AdventureWorks2025;
GO

-- Expected from supplied results: 290 employees, 0 duplicate rows.
SELECT COUNT(*) AS TotalRows, COUNT(DISTINCT EmployeeID) AS UniqueEmployees,
       COUNT(*) - COUNT(DISTINCT EmployeeID) AS DuplicateRows
FROM HumanResources.vEmployeeOrganizationChart WHERE EmployeeID <> 0;
SELECT EmployeeID, COUNT(*) AS Occurrences
FROM HumanResources.vEmployeeOrganizationChart WHERE EmployeeID <> 0
GROUP BY EmployeeID HAVING COUNT(*) > 1;
-- Expected: zero rows (missing parent IDs).
SELECT child.EmployeeID, child.EmployeeName, child.ParentEmployeeID
FROM HumanResources.vEmployeeOrganizationChart child
LEFT JOIN HumanResources.vEmployeeOrganizationChart parent ON child.ParentEmployeeID = parent.EmployeeID
WHERE child.EmployeeID <> 0 AND child.ParentEmployeeID IS NOT NULL AND parent.EmployeeID IS NULL;
-- Expected: exactly one artificial root and exactly one employee attached to it.
SELECT EmployeeID, EmployeeName, ParentEmployeeID
FROM HumanResources.vEmployeeOrganizationChart
WHERE EmployeeID = 0 OR ParentEmployeeID = 0;
