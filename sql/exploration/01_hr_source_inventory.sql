-- Project: bi-adventureworks-finance
-- Database: AdventureWorks2025
-- Domain: Human Resources
-- Run in SSMS against the AdventureWorks2025 sample database.
USE AdventureWorks2025;
GO

-- Purpose: inspect source tables, columns, existing views, and foreign keys.
SELECT * FROM HumanResources.Department;
SELECT * FROM HumanResources.Employee;
SELECT * FROM INFORMATION_SCHEMA.COLUMNS WHERE TABLE_SCHEMA = 'HumanResources' AND TABLE_NAME = 'Employee';
SELECT * FROM Person.Person;
SELECT OBJECT_DEFINITION(OBJECT_ID('HumanResources.vEmployee')) AS ViewDefinition;
SELECT * FROM HumanResources.vEmployee;
SELECT * FROM HumanResources.vEmployeeDepartment;
SELECT * FROM HumanResources.vJobCandidateEmployment;
SELECT fk.name AS ForeignKey, tp.name AS ParentTable, cp.name AS ParentColumn,
       tr.name AS ReferencedTable, cr.name AS ReferencedColumn
FROM sys.foreign_keys fk
JOIN sys.foreign_key_columns fkc ON fk.object_id = fkc.constraint_object_id
JOIN sys.tables tp ON fkc.parent_object_id = tp.object_id
JOIN sys.columns cp ON fkc.parent_object_id = cp.object_id AND fkc.parent_column_id = cp.column_id
JOIN sys.tables tr ON fkc.referenced_object_id = tr.object_id
JOIN sys.columns cr ON fkc.referenced_object_id = cr.object_id AND fkc.referenced_column_id = cr.column_id;
