# language: pt-BR
Funcionalidade: Login no Swag Labs
  Como usuário do Swag Labs
  Gostaria de fazer login com credenciais válidas
  Para acessar a página inicial e produtos

  Contexto:
    Dado que o usuário acessa a URL "https://www.saucedemo.com/"

  Cenário: Login bem-sucedido no Swag Labs
    Quando o usuário digita "standard_user" no campo Username
    E o usuário digita "secret_sauce" no campo Password
    E o usuário clica no botão Login
    Então a página inicial do Swag Labs deve estar acessível
    E o texto "Swag Labs" deve estar visível no topo
