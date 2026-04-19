# language: pt-BR

Funcionalidade: Testar página de exemplo
  Como usuário
  Gostaria de navegar e interagir com a página
  Para validar sua funcionalidade

  Contexto:
    Dado que o usuário está na página de teste

  Cenário: Validar carregamento da página
    Quando a página é carregada com sucesso
    Então a página deve estar acessível
    E os elementos devem estar visíveis

  Cenário: Navegar entre seções
    Quando o usuário clica no primeiro link
    Então a página deve atualizar
    E um novo screenshot deve ser capturado

  Cenário: Interagir com formulário
    Quando o usuário preenche um campo de entrada
    E o usuário clica em um botão
    Então a ação deve ser registrada
    E um screenshot de confirmação deve ser capturado
