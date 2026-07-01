CREATE DATABASE PizzariaDB;
GO

USE PizzariaDB;
GO

CREATE TABLE Usuario (
    Id INT IDENTITY(1,1) PRIMARY KEY,
    Nome NVARCHAR(100) NOT NULL,
    Email NVARCHAR(120) NOT NULL UNIQUE,
    SenhaHash NVARCHAR(255) NOT NULL,
    Perfil NVARCHAR(30) NOT NULL,
    Ativo BIT NOT NULL DEFAULT 1
);

CREATE TABLE Produto (
    Id INT IDENTITY(1,1) PRIMARY KEY,
    Nome NVARCHAR(120) NOT NULL,
    Descricao NVARCHAR(255) NULL,
    Preco DECIMAL(10,2) NOT NULL,
    Disponivel BIT NOT NULL DEFAULT 1
);

CREATE TABLE Pedido (
    Id INT IDENTITY(1,1) PRIMARY KEY,
    UsuarioId INT NOT NULL,
    DataCriacao DATETIME2 NOT NULL DEFAULT SYSDATETIME(),
    Status NVARCHAR(30) NOT NULL,
    Total DECIMAL(10,2) NOT NULL DEFAULT 0,
    CONSTRAINT FK_Pedido_Usuario FOREIGN KEY (UsuarioId) REFERENCES Usuario(Id)
);

CREATE TABLE ItemPedido (
    Id INT IDENTITY(1,1) PRIMARY KEY,
    PedidoId INT NOT NULL,
    ProdutoId INT NOT NULL,
    Quantidade INT NOT NULL,
    PrecoUnitario DECIMAL(10,2) NOT NULL,
    Subtotal AS (Quantidade * PrecoUnitario) PERSISTED,
    CONSTRAINT FK_ItemPedido_Pedido FOREIGN KEY (PedidoId) REFERENCES Pedido(Id),
    CONSTRAINT FK_ItemPedido_Produto FOREIGN KEY (ProdutoId) REFERENCES Produto(Id)
);

INSERT INTO Usuario (Nome, Email, SenhaHash, Perfil, Ativo)
VALUES
('Administrador', 'admin@pizzaria.com', '$2a$10$exemploBCrypt', 'ADMIN', 1),
('Cliente Exemplo', 'cliente@pizzaria.com', '$2a$10$exemploBCrypt', 'CLIENTE', 1);

INSERT INTO Produto (Nome, Descricao, Preco, Disponivel)
VALUES
('Pizza Calabresa', 'Molho, queijo, calabresa e cebola', 39.90, 1),
('Pizza Mussarela', 'Molho, queijo e orégano', 37.90, 1),
('Pizza Portuguesa', 'Molho, queijo, presunto e ovos', 42.90, 1);
