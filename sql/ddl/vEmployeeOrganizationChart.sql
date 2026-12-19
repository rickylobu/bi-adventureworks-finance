-- Project: bi-adventureworks-finance
-- Database: AdventureWorks2025
-- Purpose: flattened organization chart for Power BI / APIs.
-- Artificial root: EmployeeID 0; real employees retain original manager separately.
-- Business assumptions: exactly one CEO job title; one selected current department
-- per employee; effective parents are reattached to CEO when source parent is absent.
-- Caveat: OrganizationLevel is source-based, not recalculated effective tree depth.
USE AdventureWorks2025;
GO
CREATE OR ALTER VIEW HumanResources.vEmployeeOrganizationChart
AS
WITH CEO AS (
 SELECT TOP (1) BusinessEntityID AS CEOEmployeeID
 FROM HumanResources.Employee
 WHERE JobTitle = N'Chief Executive Officer'
 ORDER BY BusinessEntityID
), EmployeeSource AS (
 SELECT e.BusinessEntityID AS EmployeeID,
        CONCAT(p.FirstName, N' ', p.LastName) AS EmployeeName,
        p.FirstName, p.LastName, e.JobTitle, e.CurrentFlag AS IsActive,
        e.OrganizationNode.ToString() AS OrganizationNode, e.OrganizationLevel,
        d.DepartmentID, d.Name AS Department, dh.StartDate AS DepartmentStartDate,
        manager.BusinessEntityID AS OriginalManagerEmployeeID
 FROM HumanResources.Employee e
 JOIN Person.Person p ON p.BusinessEntityID = e.BusinessEntityID
 LEFT JOIN HumanResources.Employee manager
   ON e.OrganizationNode.GetAncestor(1) = manager.OrganizationNode
 OUTER APPLY (
   SELECT TOP (1) DepartmentID, StartDate
   FROM HumanResources.EmployeeDepartmentHistory
   WHERE BusinessEntityID = e.BusinessEntityID AND EndDate IS NULL
   ORDER BY StartDate DESC, DepartmentID ASC
 ) dh
 LEFT JOIN HumanResources.Department d ON d.DepartmentID = dh.DepartmentID
), OrganizationRelationships AS (
 SELECT s.*,
        CASE WHEN s.EmployeeID = ceo.CEOEmployeeID THEN 0
             WHEN s.OriginalManagerEmployeeID IS NULL THEN ceo.CEOEmployeeID
             ELSE s.OriginalManagerEmployeeID END AS ParentEmployeeID
 FROM EmployeeSource s CROSS JOIN CEO ceo
), OrganizationData AS (
 SELECT e.EmployeeID, e.ParentEmployeeID, e.OriginalManagerEmployeeID,
        e.EmployeeName, e.FirstName, e.LastName, e.JobTitle, e.IsActive,
        e.OrganizationNode, ISNULL(e.OrganizationLevel, 1) + 1 AS OrganizationLevel,
        e.DepartmentID, e.Department, e.DepartmentStartDate,
        CASE WHEN e.ParentEmployeeID = 0 THEN NULL ELSE e.ParentEmployeeID END AS ManagerEmployeeID,
        manager.EmployeeName AS ManagerName, manager.JobTitle AS ManagerJobTitle,
        CAST(CASE WHEN EXISTS (
          SELECT 1 FROM OrganizationRelationships r WHERE r.ParentEmployeeID = e.EmployeeID
        ) THEN 1 ELSE 0 END AS bit) AS IsManager
 FROM OrganizationRelationships e
 LEFT JOIN OrganizationRelationships manager ON e.ParentEmployeeID = manager.EmployeeID
)
SELECT 0 AS EmployeeID, CAST(NULL AS int) AS ParentEmployeeID,
       CAST(NULL AS int) AS OriginalManagerEmployeeID,
       N'Adventure Works' AS EmployeeName, N'Adventure' AS FirstName,
       N'Works' AS LastName, N'Organization' AS JobTitle,
       CAST(NULL AS bit) AS IsActive, CAST('/' AS nvarchar(max)) AS OrganizationNode,
       0 AS OrganizationLevel, CAST(NULL AS smallint) AS DepartmentID,
       CAST(NULL AS nvarchar(50)) AS Department,
       CAST(NULL AS datetime) AS DepartmentStartDate,
       CAST(NULL AS int) AS ManagerEmployeeID,
       CAST(NULL AS nvarchar(201)) AS ManagerName,
       CAST(NULL AS nvarchar(50)) AS ManagerJobTitle,
       CAST(1 AS bit) AS IsManager
UNION ALL
SELECT EmployeeID, ParentEmployeeID, OriginalManagerEmployeeID,
       EmployeeName, FirstName, LastName, JobTitle, IsActive,
       OrganizationNode, OrganizationLevel, DepartmentID, Department,
       DepartmentStartDate, ManagerEmployeeID, ManagerName, ManagerJobTitle, IsManager
FROM OrganizationData;
GO
