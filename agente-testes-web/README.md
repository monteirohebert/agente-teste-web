# 🤖 Agente de Testes Web com Playwright + Gherkin

Um agente inteligente de automação para testes web que simula um usuário humano **navegando, digitando, selecionando e capturando evidências** em cada passo.

## 📋 Características

✅ **Automação Web com Playwright** - Navegação, cliques, preenchimento de formulários  
✅ **Testes em Gherkin** - Cenários legíveis em português  
✅ **Screenshots Automáticos** - Uma foto de cada ação realizada  
✅ **Análise Inteligente** - Detecta elementos na página  
✅ **Geração com IA** - Cria cenários automaticamente (opcional)  
✅ **Relatórios JSON** - Documenta cada execução  

---

## 🚀 Instalação Rápida

### 1. Clonar e Instalar Dependências

```bash
cd agente-testes-web

npm install
```

### 2. Configurar Variáveis de Ambiente

```bash
cp .env.example .env
```

Edite `.env`:

```env
# Configurações do Navegador
HEADLESS=false          # true = modo silencioso, false = modo visível
SLOWMO=500             # Delay entre ações em ms

# URLs de teste
BASE_URL=https://example.com

# IA (opcional - para gerar cenários automaticamente)
OPENAI_API_KEY=sk-...seu-token-aqui...
IA_MODELO=gpt-4
```

---

## 🎯 Como Usar

### Opção 1: Testar URL Padrão com Gherkin

```bash
npm start
```

→ Usa a URL do `.env` com o arquivo `testes/teste-basico.feature`

### Opção 2: Testar URL Específica

```bash
npm run teste:basico
```

→ Testa `https://example.com`

### Opção 3: Usar Arquivo Gherkin Específico

```bash
node src/agente.js --arquivo testes/meu-teste.feature
```

### Opção 4: Combinar URL + Arquivo Gherkin

```bash
node src/agente.js --url https://meu-site.com --arquivo testes/teste-login.feature
```

### Ver Ajuda

```bash
node src/agente.js --help
```

---

## 📁 Estrutura do Projeto

```
agente-testes-web/
├── src/
│   ├── agente.js              # ⭐ Orquestrador principal
│   ├── config.js              # Configurações
│   ├── playwright-helper.js   # Automação web
│   ├── gherkin-parser.js      # Parser Gherkin
│   └── ia-engine.js           # Integração com IA
├── testes/
│   └── teste-basico.feature   # Arquivo de testes
├── screenshots/               # 📸 Capturas de cada ação
├── relatorios/                # 📊 Relatórios JSON
└── logs/                      # 📝 Logs de execução
```

---

## ✍️ Escrevendo Testes em Gherkin

### Template Básico

```gherkin
# language: pt-BR
Funcionalidade: Descrever a funcionalidade
  Como [tipo de usuário]
  Gostaria de [ação desejada]
  Para que [benefício esperado]

  Contexto:
    Dado [pré-condição compartilhada]

  Cenário: Nome descritivo do cenário
    Quando [ação do usuário]
    Então [resultado esperado]
```

### Exemplo Prático: Login

```gherkin
# language: pt-BR
Funcionalidade: Login no sistema
  Como usuário
  Gostaria de fazer login
  Para acessar minha conta

  Contexto:
    Dado que o usuário está na página de login

  Cenário: Login bem-sucedido
    Quando o usuário preenche email
    E o usuário preenche senha
    E o usuário clica em Entrar
    Então o usuário é redirecionado para dashboard

  Cenário: Email inválido
    Quando o usuário preenche email inválido
    E o usuário clica em Entrar
    Então mensagem de erro é exibida
```

---

## 🔄 Fluxo de Execução

```
┌──────────────────────────────────────────────────────┐
│  1️⃣ INICIALIZAR NAVEGADOR                           │
│     └─ Abre navegador Chromium                      │
└──────────────────┬───────────────────────────────────┘
                   ▼
┌──────────────────────────────────────────────────────┐
│  2️⃣ NAVEGAR PARA URL                                │
│     └─ 📸 Screenshot: 01-pagina-inicial.png        │
└──────────────────┬───────────────────────────────────┘
                   ▼
┌──────────────────────────────────────────────────────┐
│  3️⃣ ANALISAR ELEMENTOS                              │
│     └─ Mapeia inputs, botões, links, selects       │
└──────────────────┬───────────────────────────────────┘
                   ▼
┌──────────────────────────────────────────────────────┐
│  4️⃣ LER TESTES GHERKIN                              │
│     └─ Parsea cenários de teste                     │
└──────────────────┬───────────────────────────────────┘
                   ▼
┌──────────────────────────────────────────────────────┐
│  5️⃣ EXECUTAR TESTES                                 │
│     ├─ Passo 1: Digitar em campo                   │
│     │  └─ 📸 Screenshot: 02-digitacao.png         │
│     ├─ Passo 2: Clicar em botão                    │
│     │  └─ 📸 Screenshot: 03-clique.png            │
│     └─ Passo 3: Validar resultado                  │
│        └─ 📸 Screenshot: 04-resultado.png         │
└──────────────────┬───────────────────────────────────┘
                   ▼
┌──────────────────────────────────────────────────────┐
│  6️⃣ GERAR RELATÓRIO                                 │
│     ├─ Relatórios: ./relatorios/relatorio.json    │
│     └─ Screenshots: ./screenshots/                 │
└──────────────────────────────────────────────────────┘
```

---

## 📸 Screenshots Automáticos

Cada ação gera um screenshot numerado:

```
screenshots/
├── 01-pagina-inicial.png
├── 02-digitacao-1.png
├── 03-selecao-1.png
├── 04-clique-1.png
├── 05-digitacao-2.png
└── 06-resultado-final.png
```

**Útil para:**
- 📋 Documentação de testes
- 🐛 Debug de falhas
- 👥 Apresentações aos stakeholders

---

## 📊 Relatório Gerado

`relatorios/relatorio.json`:

```json
{
  "inicio": "2026-04-18T10:30:00.000Z",
  "fim": "2026-04-18T10:35:45.000Z",
  "duracao_ms": 345000,
  "url": "https://example.com",
  "cenarios": 3,
  "screenshots": 12,
  "status": "concluído"
}
```

---

## 🱑 Usando com IA (OpenAI/Claude)

### 1. Instalar cliente OpenAI

```bash
npm install openai
```

### 2. Configurar API Key

```env
OPENAI_API_KEY=sk-proj-sua-chave-aqui...
```

### 3. O agente gerará cenários automaticamente!

```bash
npm start
```

→ O agente analisará a página e **criará cenários com IA**  
→ Salvará em `testes/gerado-automaticamente.feature`

---

## 🛠️ Personalizando a Automação

### Adicionar Uma Ação Customizada

No `src/playwright-helper.js`, adicione um novo método:

```javascript
async preencherForm(dados) {
  for (const [campo, valor] of Object.entries(dados)) {
    await this.digitar(`[name="${campo}"]`, valor);
  }
  await this.capturarScreenshot('formulario-preenchido');
}
```

### Usar em um Teste

```gherkin
Cenário: Preencher formulário completo
  Quando o usuário preenche todos os campos
  Então um screenshot de confirmação é capturado
```

---

## ⚙️ Variáveis de Ambiente Avançadas

```env
# Navegador
HEADLESS=false              # false = visível, true = headless
SLOWMO=500                 # Delay entre ações (ms)

# Screenshot
FULLPAGE=true              # true = página inteira, false = viewport

# IA
OPENAI_API_KEY=            # Sua chave OpenAI
IA_MODELO=gpt-4            # Modelo de IA

# Timeouts
TIMEOUT=30000              # Timeout em ms

# Base URL
BASE_URL=https://example.com
```

---

## 🐛 Troubleshooting

### Erro: "Can't find chrome/chromium"

```bash
# Instalar navegadores Playwright
npx playwright install
```

### Erro: "Element not found"

- Verifique o seletor CSS no teste
- Aumente `SLOWMO` no `.env`
- Verifique se o elemento existe na página

### IA não está gerando cenários

- Confirme `OPENAI_API_KEY` no `.env`
- Verifique sua quota na OpenAI

---

## 📚 Exemplos de Uso

### Exemplo 1: Testar Formulário

```bash
# Criar arquivo de teste
cat > testes/formulario.feature << 'EOF'
# language: pt-BR
Funcionalidade: Validar formulário de contato

  Cenário: Enviar formulário com dados válidos
    Quando o usuário preenche email: "user@example.com"
    E o usuário preenche mensagem: "Olá!"
    E o usuário clica em "Enviar"
    Então mensagem de sucesso é exibida
EOF

# Executar teste
node src/agente.js --arquivo testes/formulario.feature
```

### Exemplo 2: Testar Múltiplas Páginas

```bash
node src/agente.js --url https://site1.com --arquivo testes/teste1.feature
node src/agente.js --url https://site2.com --arquivo testes/teste2.feature
```

---

## 📝 Próximos Passos

- [ ] Integrar com seu CI/CD (GitHub Actions, Jenkins)
- [ ] Adicionar assertions/validações
- [ ] Criar relatórios HTML
- [ ] Sincronizar com plataformas de teste (TestRail, Xray)

---

## 📄 Licença

MIT

---

## 💬 Suporte

Para dúvidas ou sugestões, abra uma issue no repositório.

**Desenvolvido com ❤️ para QA Automation**
