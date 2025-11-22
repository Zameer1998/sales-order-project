-- SQL Server script to create basic tables for Sales Order app

CREATE DATABASE SalesOrderDb;
GO
USE SalesOrderDb;
GO

CREATE TABLE Clients (
  Id INT IDENTITY(1,1) PRIMARY KEY,
  Name NVARCHAR(200) NOT NULL,
  Address1 NVARCHAR(200),
  Address2 NVARCHAR(200),
  Suburb NVARCHAR(100),
  State NVARCHAR(50),
  PostCode NVARCHAR(20)
);

CREATE TABLE Items (
  Id INT IDENTITY(1,1) PRIMARY KEY,
  Code NVARCHAR(50) NOT NULL,
  Description NVARCHAR(200),
  Price DECIMAL(18,2) NOT NULL
);

CREATE TABLE SalesOrders (
  Id INT IDENTITY(1,1) PRIMARY KEY,
  ClientId INT NOT NULL FOREIGN KEY REFERENCES Clients(Id),
  InvoiceDate DATETIME NOT NULL,
  ReferenceNo NVARCHAR(100),
  Note NVARCHAR(MAX)
);

CREATE TABLE SalesOrderLines (
  Id INT IDENTITY(1,1) PRIMARY KEY,
  SalesOrderId INT NOT NULL FOREIGN KEY REFERENCES SalesOrders(Id),
  ItemId INT NOT NULL FOREIGN KEY REFERENCES Items(Id),
  Note NVARCHAR(500),
  Quantity DECIMAL(18,2) NOT NULL,
  Price DECIMAL(18,2) NOT NULL,
  TaxRate DECIMAL(5,2) NOT NULL
);

-- Sample data
INSERT INTO Clients (Name, Address1, Suburb, State, PostCode) VALUES ('Acme Corp', '123 Main St', 'Colombo', 'WP', '10000');
INSERT INTO Items (Code, Description, Price) VALUES ('ITM-001','Widget A',10.00),('ITM-002','Widget B',25.00);
