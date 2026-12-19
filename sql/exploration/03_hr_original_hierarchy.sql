-- Project: bi-adventureworks-finance
-- Database: AdventureWorks2025
-- Domain: Human Resources
-- Run in SSMS against the AdventureWorks2025 sample database.
USE AdventureWorks2025;
GO

-- Purpose: inspect hierarchyid paths and source-derived manager relationships.
SELECT e.BusinessEntityID, p.FirstName + ' ' + p.LastName AS Employee,
       e.JobTitle, e.OrganizationNode.ToString() AS OrgNode, e.OrganizationLevel
FROM HumanResources.Employee e
JOIN Person.Person p ON e.BusinessEntityID = p.BusinessEntityID
ORDER BY e.OrganizationNode;

SELECT emp.BusinessEntityID AS EmployeeID,
       p.FirstName + ' ' + p.LastName AS Employee,
       emp.JobTitle, boss.BusinessEntityID AS OriginalManagerID,
       pb.FirstName + ' ' + pb.LastName AS OriginalManager
FROM HumanResources.Employee emp
LEFT JOIN HumanResources.Employee boss ON emp.OrganizationNode.GetAncestor(1) = boss.OrganizationNode
LEFT JOIN Person.Person p ON emp.BusinessEntityID = p.BusinessEntityID
LEFT JOIN Person.Person pb ON boss.BusinessEntityID = pb.BusinessEntityID
ORDER BY OriginalManagerID, EmployeeID;
