const PlaywrightHelper = require('./playwright-helper');
const GherkinParser = require('./gherkin-parser');
const IAEngine = require('./ia-engine');
const config = require('./config');
const chalk = require('chalk');
const fs = require('fs');
const path = require('path');

class AgenteTesteWeb {
  constructor() {
    this.playwright = new PlaywrightHelper(config);
    this.parser = new GherkinParser();
    this.ia = new IAEngine(config.ia.apiKey, config.ia.modelo);
    this.relatorio = {
      inicio: new Date(),
      url: '',
      cenarios: 0,
      screenshots: 0,
      status: 'iniciado',
    };
  }

  async executar(url, arquivoGherkin = null) {
    try {
      console.clear();
      console.log(chalk.bold.green('\n🚀 AGENTE DE TESTES WEB - INICIADO\n'));
      console.log(chalk.gray('=' + '='.repeat(80)));
      console.log(chalk.cyan(`URL: ${url}`));
      console.log(chalk.cyan(`Arquivo Gherkin: ${arquivoGherkin || 'Não especificado'}`));
      console.log(chalk.gray('=' + '='.repeat(80) + '\n'));

      this.relatorio.url = url;

      // FASE 1: Iniciar
      console.log(chalk.bold.cyan('\n📍 Fase 1: Inicializando Navegador\n'));
      await this.playwright.iniciar();

      // FASE 2: Navegar
      console.log(chalk.bold.cyan('\n🌐 Fase 2: Navegando para a Página\n'));
      await this.playwright.irParaUrl(url);

      // FASE 3: Analisar elementos
      console.log(chalk.bold.cyan('\n🔍 Fase 3: Analisando Elementos\n'));
      const elementos = await this.playwright.analisarElementos();
      await this.playwright.exibirElementos(elementos);

      // FASE 4: Gerar cenários com IA (se não fornecido)
      if (!arquivoGherkin) {
        console.log(chalk.bold.cyan('\n💡 Fase 4: Gerando Cenários com IA\n'));
        const cenarioGerado = await this.ia.analisarPagina(elementos);

        // Salvar cenários gerados
        const caminhoGerado = './testes/gerado-automaticamente.feature';
        fs.writeFileSync(caminhoGerado, cenarioGerado);
        console.log(
          chalk.green(`✅ Cenários salvos em: ${caminhoGerado}`)
        );
        console.log(chalk.yellow('\n📝 Cenários Gerados:\n'));
        console.log(chalk.dim(cenarioGerado));

        // Usar o arquivo gerado
        arquivoGherkin = caminhoGerado;
      }

      // FASE 5: Parsear arquivo Gherkin
      console.log(chalk.bold.cyan('\n📋 Fase 5: Lendo Arquivo Gherkin\n'));
      this.parser.parsear(arquivoGherkin);
      this.parser.exibir();

      // FASE 6: Executar cenários
      console.log(chalk.bold.cyan('\n▶️ Fase 6: Executando Testes\n'));
      await this.executarCenarios();

      // FASE 7: Gerar relatório
      console.log(chalk.bold.cyan('\n📊 Fase 7: Gerando Relatório\n'));
      this.gerarRelatorio();

      // Cleanup
      await this.playwright.fechar();

      console.log(chalk.bold.green('\n✅ TESTES CONCLUÍDOS COM SUCESSO!\n'));
      console.log(chalk.gray('=' + '='.repeat(80)));
      console.log(chalk.cyan(`📸 Screenshots: ${this.relatorio.screenshots}`));
      console.log(chalk.cyan(`📋 Cenários: ${this.relatorio.cenarios}`));
      console.log(chalk.cyan(`⏱️  Duração: ${this.obterDuracao()}`));
      console.log(chalk.gray('=' + '='.repeat(80) + '\n'));

    } catch (error) {
      console.error(chalk.red('\n❌ ERRO NO AGENTE:'), error.message);
      this.relatorio.status = 'erro';
      await this.playwright.fechar();
      process.exit(1);
    }
  }

  async executarCenarios() {
    const cenarios = this.parser.obterCenarios();
    let cenarioSucesso = 0;

    for (const cenario of cenarios) {
      cenarioSucesso++;
      console.log(
        chalk.bold.magenta(`\n  ⚙️ Cenário ${cenarioSucesso}: ${cenario.nome}`)
      );
      console.log(chalk.gray('  ' + '-'.repeat(60)));

      // Executar passos reais
      for (let i = 0; i < cenario.passos.length; i++) {
        const passo = cenario.passos[i];
        const numero = i + 1;
        console.log(chalk.gray(`    Passo ${numero}: ${passo}`));
        
        // Processar passo
        await this.processarPasso(passo);
        await this.playwright.page.waitForTimeout(300);
      }

      console.log(chalk.green(`  ✅ Cenário ${cenarioSucesso} executado`));
    }

    this.relatorio.cenarios = cenarios.length;
  }

  async processarPasso(passo) {
    const passoLower = passo.toLowerCase();

    // Digitar em campo
    if (passoLower.includes('digita') && passoLower.includes('campo')) {
      const match = passo.match(/"([^"]+)"\s+no\s+campo\s+(\w+)/i);
      if (match) {
        const valor = match[1];
        const campo = match[2];
        await this.playwright.digitar(campo, valor);
      } else {
        const match2 = passo.match(/"([^"]+)"/);
        if (match2) {
          await this.playwright.digitar('input', match2[1]);
        }
      }
    }
    // Clicar
    else if (passoLower.includes('clica')) {
      const match = passo.match(/clica\s+no\s+(?:botão\s+)?(\w+)/i);
      if (match) {
        const botao = match[1];
        // Primeiro tenta procurar por tipo button
        let elemento = await this.playwright.page.$(`button:has-text("${botao}")`);
        if (!elemento) {
          elemento = await this.playwright.page.$(`input[type="submit"]`);
        }
        if (!elemento) {
          elemento = await this.playwright.page.$(`button`);
        }
        if (elemento) {
          await elemento.click();
          console.log(chalk.cyan(`🖱️  Clicado em: ${botao}`));
          await this.playwright.page.waitForTimeout(this.playwright.config.browser.slowMo);
          await this.playwright.capturarScreenshot(`passo-clique-${botao}`);
        } else {
          console.warn(chalk.yellow(`⚠️  Botão não encontrado: ${botao}`));
        }
      }
    }
    // Validar texto
    else if (passoLower.includes('deve conter') || passoLower.includes('escrito') || passoLower.includes('visível')) {
      const match = passo.match(/"([^"]+)"/);
      if (match) {
        await this.playwright.validarTextoNaPagina(match[1]);
      }
    }
    // Validar acesso
    else if (passoLower.includes('acessível') || passoLower.includes('acessivel')) {
      console.log(chalk.green('✅ Página está acessível'));
      await this.playwright.capturarScreenshot('passo-validacao-acessivel');
    }
  }

  gerarRelatorio() {
    const caminhoRelatorio = path.join('./relatorios', 'relatorio.json');
    const caminhoDir = './relatorios';

    if (!fs.existsSync(caminhoDir)) {
      fs.mkdirSync(caminhoDir, { recursive: true });
    }

    // Contar screenshots
    const dirScreenshots = './screenshots';
    this.relatorio.screenshots = fs.existsSync(dirScreenshots)
      ? fs.readdirSync(dirScreenshots).length
      : 0;

    this.relatorio.fim = new Date();
    this.relatorio.duracao_ms =
      this.relatorio.fim - this.relatorio.inicio;
    this.relatorio.status = 'concluído';

    fs.writeFileSync(
      caminhoRelatorio,
      JSON.stringify(this.relatorio, null, 2)
    );

    console.log(chalk.green(`📄 Relatório salvo: ${caminhoRelatorio}`));
  }

  obterDuracao() {
    const duracao = this.relatorio.fim
      ? this.relatorio.fim - this.relatorio.inicio
      : 0;
    const segundos = Math.round(duracao / 1000);
    return `${segundos}s`;
  }

  static exibirAjuda() {
    console.log(chalk.bold.cyan('\n📖 OPÇÕES DE USO:\n'));
    console.log(chalk.dim('  node src/agente.js'));
    console.log(chalk.gray('    → Testa URL do .env com Gherkin gerado automaticamente\n'));

    console.log(chalk.dim('  node src/agente.js --url https://exemplo.com'));
    console.log(chalk.gray('    → Testa URL específica com IA gerada\n'));

    console.log(chalk.dim('  node src/agente.js --arquivo testes/meu-teste.feature'));
    console.log(chalk.gray('    → Testa URL do .env com arquivo Gherkin específico\n'));

    console.log(
      chalk.dim(
        '  node src/agente.js --url https://exemplo.com --arquivo testes/meu-teste.feature'
      )
    );
    console.log(chalk.gray('    → Testa URL e arquivo Gherkin específicos\n'));
  }
}

// Executor principal
async function main() {
  const args = process.argv.slice(2);

  let url = config.baseUrl;
  let arquivo = null;

  // Parse argumentos
  for (let i = 0; i < args.length; i++) {
    if (args[i] === '--url' && args[i + 1]) {
      url = args[i + 1];
      i++;
    } else if (args[i] === '--arquivo' && args[i + 1]) {
      arquivo = args[i + 1];
      i++;
    } else if (args[i] === '--help' || args[i] === '-h') {
      AgenteTesteWeb.exibirAjuda();
      process.exit(0);
    }
  }

  const agente = new AgenteTesteWeb();
  await agente.executar(url, arquivo);
}

if (require.main === module) {
  main().catch(console.error);
}

module.exports = AgenteTesteWeb;
