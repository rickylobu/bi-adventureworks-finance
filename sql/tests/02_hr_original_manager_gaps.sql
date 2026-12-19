-- Project: bi-adventureworks-finance
-- Database: AdventureWorks2025
-- Domain: Human Resources
-- Run in SSMS against the AdventureWorks2025 sample database.
USE AdventureWorks2025;
GO

-- Purpose: detect employees with no manager resolved from source hierarchyid.
-- Observed IDs in supplied results: 1, 2, 16, 25, 234, 263, 273.
SELECT e.BusinessEntityID AS EmployeeID, e.JobTitle,
       e.OrganizationNode.ToString() AS OrganizationNode,
       manager.BusinessEntityID AS OriginalManagerID
FROM HumanResources.Employee e
LEFT JOIN HumanResources.Employee manager
  ON e.OrganizationNode.GetAncestor(1) = manager.OrganizationNode
WHERE manager.BusinessEntityID IS NULL;
-- Audit differences between source-derived and effective parent.
SELECT EmployeeID, EmployeeName, OriginalManagerEmployeeID, ParentEmployeeID
FROM HumanResources.vEmployeeOrganizationChart
WHERE EmployeeID <> 0 AND
      (OriginalManagerEmployeeID IS NULL OR OriginalManagerEmployeeID <> ParentEmployeeID);
-- Check assumption of exactly one CEO.
SELECT COUNT(*) AS CEOCount FROM HumanResources.Employee WHERE JobTitle = N'Chief Executive Officer';
