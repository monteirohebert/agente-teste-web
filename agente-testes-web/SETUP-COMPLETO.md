# 🎉 AGENTE DE TESTES WEB - PRONTO PARA USAR!

Seu agente de automação web com JavaScript + Playwright está **100% configurado e pronto para rodar**.

---

## 📂 Localização do Projeto

```
d:\Agente\agente-testes-web\
```

Abra esta pasta no VS Code:

```bash
code d:\Agente\agente-testes-web
```

---

## ⚡ COMEÇAR AGORA

### Passo 1: Abrir Terminal

No VS Code, pressione `Ctrl + ~ ` ou vá em **Terminal** → **New Terminal**

### Passo 2: Instalar Dependências

```bash
npm install
```

⏸️ Aguarde ~3 minutos (Playwright é grande)

### Passo 3: Executar Agente

```bash
npm start
```

✅ Pronto! Um navegador se abrirá e começará a testar a página!

---

## 📁 Estrutura do Projeto

```
agente-testes-web/
│
├── 📄 QUICKSTART.md              ← LEIA PRIMEIRO (guia rápido)
├── 📄 README.md                  ← Documentação completa
│
├── 📁 src/                       ← CÓDIGO PRINCIPAL
│   ├── agente.js                 ← Orquestrador (começa aqui!)
│   ├── config.js                 ← Configurações
│   ├── playwright-helper.js      ← Automação web
│   ├── gherkin-parser.js         ← Parser Gherkin
│   └── ia-engine.js              ← IA (opcional)
│
├── 📁 testes/                    ← SEUS TESTES
│   └── teste-basico.feature      ← Exemplo em Gherkin
│
├── 📁 screenshots/               ← 📸 RESULTADOS
├── 📁 relatorios/                ← 📊 RELATÓRIOS
└── 📁 logs/                      ← 📝 LOGS
```

---

## 🎯 3 Maneiras de Usar

### Modo 1: Automático (Mais Fácil) ⭐

```bash
npm start
```

- Usa URL do `.env` (https://example.com)
- Testa arquivo `testes/teste-basico.feature`
- Gera screenshots em `screenshots/`

### Modo 2: Seu Próprio Site

```bash
node src/agente.js --url https://seu-site.com
```

### Modo 3: Seu Próprio Teste

```bash
node src/agente.js --arquivo testes/seu-teste.feature
```

---

## ✍️ Escrever Seu Primeiro Teste

### 1. Criar arquivo `.feature`

```bash
# Abra o terminal e execute:
cat > testes/meu-login.feature << 'EOF'
# language: pt-BR
Funcionalidade: Login
  Como usuário
  Gostaria de fazer login
  Para acessar minha conta

  Cenário: Login bem-sucedido
    Quando o usuário preenche credenciais
    E clica em Entrar
    Então é redirecionado para dashboard
EOF
```

### 2. Executar seu teste

```bash
node src/agente.js --arquivo testes/meu-login.feature
```

💡 **Dica:** Use sua skill Gherkin criada em `.github/skills/gherkin-test-writing/` para seguir o padrão!

---

## 📖 Documentação

- **[QUICKSTART.md](./QUICKSTART.md)** - Guia rápido (5 min)
- **[README.md](./README.md)** - Documentação completa
- **[../Gherkin.md](../Gherkin.md)** - Padrão Gherkin do projeto
- **[../.github/skills/gherkin-test-writing/SKILL.md](../.github/skills/gherkin-test-writing/SKILL.md)** - Skill de escrita Gherkin

---

## 🔍 Exemplos de Testes

### Exemplo 1: Testar Página Simples

```gherkin
# language: pt-BR
Funcionalidade: Página inicial
  Como visitante
  Gostaria de acessar a página
  Para ver conteúdo

  Cenário: Página carrega corretamente
    Quando a página é acessada
    Então elementos são visíveis
```

### Exemplo 2: Testar Formulário

```gherkin
Funcionalidade: Formulário de contato
  Cenário: Enviar mensagem
    Quando o usuário preenche email
    E preenche mensagem
    E clica em Enviar
    Então confirmação é exibida
```

### Exemplo 3: Testar Login

```gherkin
Funcionalidade: Autenticação
  Cenário: Login bem-sucedido
    Quando o usuário digita usuario@email.com
    E digita senha123
    E clica em Entrar
    Então acesso é concedido
```

---

## 📸 O Que Você Verá

Após executar `npm start`:

1. **Navegador abre** e acessa a URL
2. **Analisa elementos** (inputs, botões, links)
3. **Executa cada passo** do arquivo `.feature`
4. **Captura screenshots** de cada ação
5. **Gera relatório** JSON
6. **Fecha navegador**

---

## 🎬 Checklist de Setup

- [ ] Pasta `agente-testes-web` criada
- [ ] Terminal aberto nela
- [ ] `npm install` executado
- [ ] `.env` copiado de `.env.example`
- [ ] `npm start` rodou com sucesso?
- [ ] Screenshots gerados em `screenshots/`?
- [ ] Relatório criado em `relatorios/`?

Se tudo ✅, você está pronto!

---

## 🆘 Precisa de Ajuda?

### Erro: "playwright not installed"

```bash
npx playwright install
npm install
```

### Erro: "Element not found"

1. Verifique o nome do elemento
2. Aumente `SLOWMO` no `.env` (ex: 1000)
3. Teste em `headless: false`

### Não vê nenhum screenshot?

1. Verifique se `screenshots/` foi criada
2. Veja `relatorios/relatorio.json` para mais info

---

## 🚀 Próximos Passos

1. ✅ Execute `npm start`
2. ✅ Abra `screenshots/` para ver os resultados
3. ✅ Crie seu próprio arquivo `.feature`
4. ✅ Customise automação conforme precisa
5. ✅ Integre com CI/CD (opcional)

---

## 📚 Recursos Adicionais

- **Playwright Docs**: https://playwright.dev/
- **Gherkin Guide**: https://cucumber.io/docs/gherkin/
- **Seu Skill Gherkin**: `.github/skills/gherkin-test-writing/`

---

## 💡 Dica Profissional

Para integrar com seu Agente QA:

1. Gere testes com IA automáticamente
2. Valide com stakeholders
3. Execute testes regularmente
4. Monitore screenshots para regressões

---

**Agora é com você! 🎯**

```bash
npm start
```

Divirta-se automatizando! 🚀✨
