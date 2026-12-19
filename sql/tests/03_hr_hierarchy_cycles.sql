-- Project: bi-adventureworks-finance
-- Database: AdventureWorks2025
-- Domain: Human Resources
-- Run in SSMS against the AdventureWorks2025 sample database.
USE AdventureWorks2025;
GO

-- Purpose: detect cycles in the EFFECTIVE parent chain before using DAX PATH.
-- Expected from supplied results: zero rows.
WITH EmployeePaths AS
(
 SELECT EmployeeID AS StartEmployeeID, EmployeeID, ParentEmployeeID,
        CAST('|' + CAST(EmployeeID AS varchar(20)) + '|' AS varchar(max)) AS VisitedPath,
        0 AS HasCycle
 FROM HumanResources.vEmployeeOrganizationChart WHERE EmployeeID <> 0
 UNION ALL
 SELECT ep.StartEmployeeID, parent.EmployeeID, parent.ParentEmployeeID,
        CAST(ep.VisitedPath + CAST(parent.EmployeeID AS varchar(20)) + '|' AS varchar(max)),
        CASE WHEN CHARINDEX('|' + CAST(parent.EmployeeID AS varchar(20)) + '|', ep.VisitedPath) > 0 THEN 1 ELSE 0 END
 FROM EmployeePaths ep
 JOIN HumanResources.vEmployeeOrganizationChart parent ON ep.ParentEmployeeID = parent.EmployeeID
 WHERE ep.HasCycle = 0
)
SELECT DISTINCT StartEmployeeID, VisitedPath FROM EmployeePaths WHERE HasCycle = 1
OPTION (MAXRECURSION 0);
