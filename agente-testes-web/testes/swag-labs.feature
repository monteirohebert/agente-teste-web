# language: pt-BR
Funcionalidade: login no swag labs
  Como usuário
  Gostaria de acessar a url
  Para validar sua funcionalidade de login

  Contexto:
    Dado usuário acesse a url swag labs "https://www.saucedemo.com/" e efetuar login

  Cenário 01: Validar carregamento da página
    Quando a página é carregada
    Então a página deve estar acessível
    
  Cenário 02: validar login na página
    Quando digitar "standard_user" no campo "Username"
    E digitar "secret_sauce" no campo "Password"
    Então a home deve estar acessivel
    E deve conter escrito "Swag Labs" no topo da página
