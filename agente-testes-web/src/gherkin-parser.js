const fs = require('fs');
const path = require('path');
const chalk = require('chalk');

class GherkinParser {
  constructor() {
    this.feature = null;
    this.cenarios = [];
    this.contexto = [];
  }

  parsear(caminhoArquivo) {
    try {
      const conteudo = fs.readFileSync(caminhoArquivo, 'utf-8');
      const linhas = conteudo.split('\n');

      let cenarioAtual = null;
      let emContexto = false;

      for (let i = 0; i < linhas.length; i++) {
        const linha = linhas[i];
        const linhaLimpa = linha.trim();

        // Ignorar linhas vazias e comentários
        if (!linhaLimpa || linhaLimpa.startsWith('#')) {
          continue;
        }

        // Feature
        if (linhaLimpa.toLowerCase().startsWith('funcionalidade:')) {
          this.feature = linhaLimpa.replace(/funcionalidade:/i, '').trim();
        }

        // Contexto
        if (linhaLimpa.toLowerCase() === 'contexto:') {
          emContexto = true;
          continue;
        }

        // Cenário
        if (linhaLimpa.toLowerCase().startsWith('cenário:')) {
          emContexto = false;
          cenarioAtual = {
            nome: linhaLimpa.replace(/cenário:/i, '').trim(),
            passos: [],
          };
          this.cenarios.push(cenarioAtual);
          continue;
        }

        // Passos
        const ehPasso =
          linhaLimpa.toLowerCase().startsWith('dado') ||
          linhaLimpa.toLowerCase().startsWith('quando') ||
          linhaLimpa.toLowerCase().startsWith('então') ||
          linhaLimpa.toLowerCase().startsWith('e') ||
          linhaLimpa.toLowerCase().startsWith('mas');

        if (ehPasso) {
          if (emContexto) {
            this.contexto.push(linhaLimpa);
          } else if (cenarioAtual) {
            cenarioAtual.passos.push(linhaLimpa);
          }
        }
      }

      console.log(chalk.green(`✅ Arquivo Gherkin parseado: ${caminhoArquivo}`));
      return this;
    } catch (error) {
      console.error(chalk.red('❌ Erro ao parsear Gherkin:'), error.message);
      throw error;
    }
  }

  obterCenarios() {
    return this.cenarios;
  }

  obterContexto() {
    return this.contexto;
  }

  exibir() {
    console.log(chalk.bold.blue(`\n📋 FUNCIONALIDADE: ${this.feature}\n`));

    if (this.contexto.length > 0) {
      console.log(chalk.cyan('  Contexto:'));
      this.contexto.forEach((passo) => {
        console.log(chalk.gray(`    ${passo}`));
      });
      console.log();
    }

    this.cenarios.forEach((cenario, index) => {
      console.log(chalk.yellow(`  📌 Cenário ${index + 1}: ${cenario.nome}`));
      cenario.passos.forEach((passo) => {
        console.log(chalk.gray(`    ${passo}`));
      });
      console.log();
    });
  }

  static gerar_template() {
    return `# language: pt-BR
Funcionalidade: Descrever a funcionalidade
  Como [tipo de usuário]
  Gostaria de [ação desejada]
  Para que [benefício esperado]

  Contexto:
    Dado [pré-condição]

  Cenário: Descrição do cenário
    Quando [ação]
    Então [resultado esperado]
`;
  }
}

module.exports = GherkinParser;
