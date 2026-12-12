-- Fails the pipeline when the restored source database is missing core data.
SET NOCOUNT ON;

IF NOT EXISTS (SELECT 1 FROM HumanResources.Employee)
    THROW 50001, 'HumanResources.Employee is empty.', 1;

IF NOT EXISTS (SELECT 1 FROM Sales.SalesOrderHeader)
    THROW 50002, 'Sales.SalesOrderHeader is empty.', 1;
