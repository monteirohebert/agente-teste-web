const chalk = require('chalk');

/**
 * IAEngine - Integração com LLM (OpenAI, Claude, etc)
 * Versão simplificada para uso básico
 * Para usar com IA real, instale: npm install openai
 */
class IAEngine {
  constructor(apiKey = '', modelo = 'gpt-4') {
    this.apiKey = apiKey;
    this.modelo = modelo;
    this.disponivel = !!apiKey;

    if (!this.disponivel) {
      console.log(
        chalk.yellow(
          '⚠️  IA desabilitada. Configure OPENAI_API_KEY no .env para ativar'
        )
      );
    }
  }

  /**
   * Analisa elementos de página e sugere cenários de teste
   */
  async analisarPagina(elementos) {
    console.log(chalk.blue('\n🤖 Gerando sugestões de teste com IA...\n'));

    if (!this.disponivel) {
      console.log(
        chalk.yellow(
          '→ Usando template genérico (configure IA para sugestões inteligentes)\n'
        )
      );
      return this.gerar_template_genererico(elementos);
    }

    try {
      // Implementação com OpenAI (quando API_KEY está disponível)
      // const response = await this.chamar_openai(prompt);
      // return response;

      return this.gerar_template_genererico(elementos);
    } catch (error) {
      console.error(chalk.red('❌ Erro ao chamar IA:'), error.message);
      return this.gerar_template_genererico(elementos);
    }
  }

  /**
   * Gera template genérico baseado em elementos encontrados
   */
  gerar_template_genererico(elementos) {
    let cenarios = `# language: pt-BR
Funcionalidade: Fluxo da Página
  Como usuário
  Gostaria de interagir com a página
  Para validar sua funcionalidade

  Contexto:
    Dado que o usuário está na página

  Cenário: Validar carregamento da página
    Quando a página é carregada
    Então a página deve estar acessível

`;

    // Sugerir cenários baseado em inputs
    if (elementos.inputs && elementos.inputs.length > 0) {
      cenarios += `  Cenário: Preencher campos de entrada
    Quando o usuário preenche os campos
    Então os valores devem ser aceitos

`;
    }

    // Sugerir cenários baseado em botões
    if (elementos.buttons && elementos.buttons.length > 0) {
      const primeiroBtn = elementos.buttons[0]?.texto || 'Botão';
      cenarios += `  Cenário: Clicar em botão de ação
    Quando o usuário clica em "${primeiroBtn}"
    Então a ação deve ser executada

`;
    }

    // Sugerir cenários baseado em selects
    if (elementos.selects && elementos.selects.length > 0) {
      cenarios += `  Cenário: Selecionar opção em lista
    Quando o usuário seleciona uma opção
    Então a seleção deve ser registrada

`;
    }

    return cenarios;
  }

  /**
   * Template de chamada OpenAI (para futura implementação)
   */
  static async chamar_openai(prompt, apiKey, modelo) {
    try {
      // Descomente e ajuste quando instalar openai
      /*
      const { OpenAI } = require('openai');
      const client = new OpenAI({ apiKey });
      
      const response = await client.chat.completions.create({
        model: modelo,
        messages: [{ role: 'user', content: prompt }],
        temperature: 0.7,
      });

      return response.choices[0].message.content;
      */

      throw new Error('OpenAI não está instalado. Execute: npm install openai');
    } catch (error) {
      console.error(chalk.red('Erro OpenAI:'), error.message);
      return null;
    }
  }

  /**
   * Método estático para gerar prompt de análise
   */
  static criar_prompt_analise(elementos) {
    return `
Você é um especialista em QA. Analisando estes elementos de página:

Inputs: ${JSON.stringify(elementos.inputs || [], null, 2)}
Botões: ${JSON.stringify(elementos.buttons || [], null, 2)}
Selects: ${JSON.stringify(elementos.selects || [], null, 2)}

Gere 3 cenários de teste em formato Gherkin.
Use português brasileiro.
Responda APENAS com o conteúdo Gherkin válido.
    `;
  }
}

module.exports = IAEngine;
