-- Project: bi-adventureworks-finance
-- Database: AdventureWorks2025
-- Domain: Human Resources
-- Run in SSMS against the AdventureWorks2025 sample database.
USE AdventureWorks2025;
GO

-- Purpose: compare active employee status against department history.
-- Important: EndDate IS NOT NULL identifies a completed department assignment,
-- not necessarily a former employee. Categories in the first query overlap.
SELECT COUNT(DISTINCT e.BusinessEntityID) AS TotalEmployees,
       COUNT(DISTINCT CASE WHEN edh.EndDate IS NULL THEN e.BusinessEntityID END) AS EmployeesWithActiveDepartmentHistory,
       COUNT(DISTINCT CASE WHEN edh.EndDate IS NOT NULL THEN e.BusinessEntityID END) AS EmployeesWithEndedDepartmentHistory
FROM HumanResources.Employee e
JOIN HumanResources.EmployeeDepartmentHistory edh ON e.BusinessEntityID = edh.BusinessEntityID;
-- Observed in supplied sample: 290 / 290 / 5.

-- CurrentFlag is the source's employee status indicator.
SELECT COUNT(*) AS TotalEmployees,
       SUM(CASE WHEN CurrentFlag = 1 THEN 1 ELSE 0 END) AS ActiveEmployees,
       SUM(CASE WHEN CurrentFlag = 0 THEN 1 ELSE 0 END) AS FormerEmployees
FROM HumanResources.Employee;
-- Observed in supplied sample: 290 / 290 / 0.
