-- Project: bi-adventureworks-finance
-- Database: AdventureWorks2025
-- Domain: Human Resources
-- Run in SSMS against the AdventureWorks2025 sample database.
USE AdventureWorks2025;
GO

-- Expected: 290 / 290 / 0 from supplied sample; excludes artificial root.
SELECT COUNT(*) AS TotalEmployees,
 SUM(CASE WHEN IsActive = 1 THEN 1 ELSE 0 END) AS ActiveEmployees,
 SUM(CASE WHEN IsActive = 0 THEN 1 ELSE 0 END) AS FormerEmployees
FROM HumanResources.vEmployeeOrganizationChart WHERE EmployeeID <> 0;
-- Check filtered visual inputs separately: a department filter can remove ancestors
-- even when this SQL view has no missing parent IDs.
