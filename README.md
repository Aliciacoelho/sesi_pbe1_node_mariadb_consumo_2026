# Backend energia - Gestão de Consumo de Energia

## Descrição
O Backend Energia foi desenvolvido para atender à necessidade do SESI de registrar e monitorar o consumo de energia elétrica em diferentes locais e equipamentos.

O sistema permite cadastrar usuários, realizar login, registrar e consultar consumos de energia, atualizar e excluir registros, além de calcular a média geral de consumo em kWh.

## Diagrama de Classes

![DER](docs/der_energia.png)

## Tecnologias 

- Node.js
- Express
- MySQL
- MySQL2
- Cors
- JavaScript
- Visual Studio Code
- Thunder Client para testes das rotas.

## Configurar o banco de dados 

1. Abra o MySQL Workbench.

2. Abra o arquivo db/script.sql.

3. Execute o script para criar o banco de dados gestao_consumo, as tabelas e os registros iniciais.

## Instale as dependências 
Abra a pasta do projeto no Visual Studio Code e execute no terminal:
```npm install```

## Iniciar o servidor
Execute o comando : 

```node server.js```

O servidor será iniciado na porta 3000.

Mensagem esperada:
```Servidor rodando na porta 3000```

## Print dos testes : 

Listar usuários : 
<br>
![GET](docs/get-usuarios.png)

Buscar usuário por ID : 
<br>
![GET](docs/get-buscarporid.png)

Cadastrar usuário : 
<br>
![POST](docs/post-usuarios.png)

Editar usuário : 
<br>
![PUT](docs/put-usuarios.png)

Excluir usuário: 
<br>
![DELETE](docs/delete-usuario.png)

Realizar login:
<br>
![POST](docs/post-login.png)

Listar consumos : 
<br>
![GET](docs/get-consumos.png)

Buscar consumo : 
<br>
![GET](docs/get.buscarpoidconsumo.png)

Cadastrar consumo : 
<br>
![POST](docs/post-consumos.png)

Editar consumo : 
<br>
![PUT](docs/put-consumos.png)

Excluir consumo : 
<br>
![DELETE](docs/delete-consumos.png)

Consultar média de resumo : 
![GET](docs/consumos.resumo.png)











