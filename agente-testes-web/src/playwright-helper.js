const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');
const chalk = require('chalk');

class PlaywrightHelper {
  constructor(config) {
    this.config = config;
    this.browser = null;
    this.page = null;
    this.screenshotCounter = 0;
  }

  async iniciar() {
    try {
      this.browser = await chromium.launch({
        headless: this.config.browser.headless,
      });
      this.page = await this.browser.newPage();
      console.log(chalk.green('✅ Navegador iniciado com sucesso'));
    } catch (error) {
      console.error(chalk.red('❌ Erro ao iniciar navegador:'), error.message);
      throw error;
    }
  }

  async irParaUrl(url) {
    try {
      await this.page.goto(url, { waitUntil: 'networkidle' });
      console.log(chalk.blue(`📍 Navegando para: ${url}`));
      await this.page.waitForTimeout(500);
      await this.capturarScreenshot('01-pagina-inicial');
    } catch (error) {
      console.error(chalk.red('❌ Erro ao navegar:'), error.message);
    }
  }

  async digitar(seletor, texto) {
    try {
      // Tentar encontrar por diferentes seletores
      let element = await this.page.$(seletor);
      
      if (!element) {
        element = await this.page.$(`[placeholder="${seletor}"]`);
      }
      
      if (!element) {
        element = await this.page.$(`[name="${seletor}"]`);
      }

      if (!element) {
        element = await this.page.$(`input[type="text"]`)
      }

      if (element) {
        await element.fill('');
        await element.type(texto, { delay: 50 });
        console.log(chalk.cyan(`⌨️  Digitado "${texto}" no campo: ${seletor}`));
        await this.page.waitForTimeout(this.config.browser.slowMo);
        await this.capturarScreenshot(`passo-digitar-${seletor}`);
      } else {
        console.warn(chalk.yellow(`⚠️  Campo não encontrado: ${seletor}`));
      }
    } catch (error) {
      console.error(chalk.red('❌ Erro ao digitar:'), error.message);
    }
  }

  async digitarNoInicio(nomeDoSegundo, texto) {
    try {
      // Função especial para digitar no primeiro campo
      const inputs = await this.page.$$('input');
      if (inputs.length > 0) {
        await inputs[0].fill(texto);
        await inputs[0].type(texto, { delay: 50 });
        console.log(chalk.cyan(`⌨️  Digitado "${texto}" (primeiro campo)`));
        await this.page.waitForTimeout(this.config.browser.slowMo);
        await this.capturarScreenshot(`passo-digitar-username`);
      }
    } catch (error) {
      console.error(chalk.red('❌ Erro ao digitar:'), error.message);
    }
  }

  async selecionarOpcao(seletor, valor) {
    try {
      const element = await this.page.$(seletor);
      
      if (element) {
        await this.page.selectOption(seletor, valor);
        console.log(chalk.cyan(`✓ Selecionado: ${valor}`));
      } else {
        console.warn(chalk.yellow(`⚠️  Elemento não encontrado: ${seletor}`));
      }

      await this.page.waitForTimeout(this.config.browser.slowMo);
      await this.capturarScreenshot(`selecao-${this.screenshotCounter}`);
    } catch (error) {
      console.error(chalk.red('❌ Erro ao selecionar:'), error.message);
    }
  }

  async clicar(seletor, texto = null) {
    try {
      let element = await this.page.$(seletor);

      // Se não encontrou, tenta procurar por texto
      if (!element && texto) {
        element = await this.page.$(`button:has-text("${texto}")`);
      }

      // Tenta procurar por button com o texto
      if (!element) {
        const buttons = await this.page.$$('button');
        for (const btn of buttons) {
          const txtBtn = await btn.textContent();
          if (txtBtn && txtBtn.includes(texto || seletor)) {
            element = btn;
            break;
          }
        }
      }

      if (element) {
        await element.click();
        console.log(chalk.cyan(`🖱️  Clicado em: ${seletor || texto}`));
        await this.page.waitForTimeout(this.config.browser.slowMo);
        await this.capturarScreenshot(`passo-clique-${seletor || texto}`);
      } else {
        console.warn(chalk.yellow(`⚠️  Botão não encontrado: ${seletor || texto}`));
      }
    } catch (error) {
      console.error(chalk.red('❌ Erro ao clicar:'), error.message);
    }
  }

  async validarTextoNaPagina(texto) {
    try {
      const contem = await this.page.locator(`text=${texto}`).isVisible().catch(() => false);
      
      if (contem) {
        console.log(chalk.green(`✅ Texto encontrado: "${texto}"`));
        await this.capturarScreenshot(`passo-validacao-${texto}`);
        return true;
      } else {
        console.warn(chalk.yellow(`⚠️  Texto não encontrado: "${texto}"`));
        await this.capturarScreenshot(`passo-validacao-falha-${texto}`);
        return false;
      }
    } catch (error) {
      console.error(chalk.red('❌ Erro ao validar texto:'), error.message);
      return false;
    }
  }

  async capturarScreenshot(nome) {
    try {
      if (!fs.existsSync(this.config.screenshot.path)) {
        fs.mkdirSync(this.config.screenshot.path, { recursive: true });
      }

      this.screenshotCounter++;
      const numeroFormatado = String(this.screenshotCounter).padStart(2, '0');
      const caminhoArquivo = path.join(
        this.config.screenshot.path,
        `${numeroFormatado}-${nome}.png`
      );

      await this.page.screenshot({
        path: caminhoArquivo,
        fullPage: this.config.screenshot.fullPage,
      });

      console.log(chalk.magenta(`📸 Screenshot: ${numeroFormatado}-${nome}.png`));
    } catch (error) {
      console.error(chalk.red('❌ Erro ao capturar screenshot:'), error.message);
    }
  }

  async analisarElementos() {
    try {
      console.log(chalk.yellow('\n🔍 Analisando elementos da página...\n'));

      const elementos = await this.page.evaluate(() => {
        const itens = {
          inputs: [],
          buttons: [],
          links: [],
          selects: [],
          textos: [],
        };

        // Inputs
        document.querySelectorAll('input').forEach((el) => {
          if (el.offsetHeight > 0 && el.offsetWidth > 0) {
            itens.inputs.push({
              tipo: el.type,
              id: el.id || 'sem-id',
              name: el.name || 'sem-name',
              placeholder: el.placeholder || '-',
              visivel: true,
            });
          }
        });

        // Buttons
        document.querySelectorAll('button').forEach((el) => {
          if (el.offsetHeight > 0 && el.offsetWidth > 0) {
            itens.buttons.push({
              texto: el.textContent.trim(),
              id: el.id || 'sem-id',
              tipo: el.type || 'button',
            });
          }
        });

        // Links
        document.querySelectorAll('a').forEach((el) => {
          if (el.offsetHeight > 0 && el.offsetWidth > 0) {
            itens.links.push({
              texto: el.textContent.trim(),
              href: el.href,
            });
          }
        });

        // Selects
        document.querySelectorAll('select').forEach((el) => {
          if (el.offsetHeight > 0 && el.offsetWidth > 0) {
            itens.selects.push({
              name: el.name || 'sem-name',
              opcoes: Array.from(el.options)
                .map((o) => o.text)
                .filter((t) => t.trim()),
            });
          }
        });

        // Títulos e textos principais
        document.querySelectorAll('h1, h2').forEach((el) => {
          itens.textos.push({
            tipo: el.tagName,
            conteudo: el.textContent.trim(),
          });
        });

        return itens;
      });

      return elementos;
    } catch (error) {
      console.error(chalk.red('❌ Erro ao analisar elementos:'), error.message);
      return {};
    }
  }

  async exibirElementos(elementos) {
    console.log(chalk.bold.yellow('\n📊 ELEMENTOS ENCONTRADOS NA PÁGINA:\n'));

    if (elementos.textos && elementos.textos.length > 0) {
      console.log(chalk.blue('  📝 Textos Principais:'));
      elementos.textos.forEach((t) => {
        console.log(chalk.dim(`    • [${t.tipo}] ${t.conteudo}`));
      });
      console.log();
    }

    if (elementos.inputs && elementos.inputs.length > 0) {
      console.log(chalk.blue('  ⌨️  Campos de Entrada:'));
      elementos.inputs.forEach((inp) => {
        console.log(
          chalk.dim(
            `    • ${inp.tipo.toUpperCase()} - ${
              inp.placeholder || inp.name
            }`
          )
        );
      });
      console.log();
    }

    if (elementos.selects && elementos.selects.length > 0) {
      console.log(chalk.blue('  ✓ Seletores:'));
      elementos.selects.forEach((sel) => {
        console.log(chalk.dim(`    • ${sel.name} (${sel.opcoes.length} opções)`));
      });
      console.log();
    }

    if (elementos.buttons && elementos.buttons.length > 0) {
      console.log(chalk.blue('  🔘 Botões:'));
      elementos.buttons.forEach((btn) => {
        console.log(chalk.dim(`    • ${btn.texto}`));
      });
      console.log();
    }

    if (elementos.links && elementos.links.length > 0) {
      console.log(chalk.blue('  🔗 Links:'));
      elementos.links.slice(0, 5).forEach((lnk) => {
        console.log(chalk.dim(`    • ${lnk.texto}`));
      });
      console.log();
    }
  }

  async fechar() {
    try {
      if (this.browser) {
        await this.browser.close();
        console.log(chalk.green('✅ Navegador fechado com sucesso'));
      }
    } catch (error) {
      console.error(chalk.red('❌ Erro ao fechar navegador:'), error.message);
    }
  }
}

module.exports = PlaywrightHelper;
