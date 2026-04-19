# ⚡ QUICKSTART - Começar em 5 Minutos

## 1️⃣ Instalar Dependências

```bash
npm install
```

Aguarde ~2-3 minutos para instalar Playwright e dependências.

---

## 2️⃣ Copiar Arquivo .env

```bash
cp .env.example .env
```

Seu arquivo `.env` já está pronto! Use conforme está.

---

## 3️⃣ Executar o Agente

### Opção A: Teste Rápido (Recomendado)

```bash
npm start
```

Isso irá:
- ✅ Abrir https://example.com no navegador
- ✅ Analisar elementos da página
- ✅ Executar testes do arquivo `testes/teste-basico.feature`
- ✅ Capturar screenshots de cada ação
- ✅ Gerar relatório em `relatorios/relatorio.json`

### Opção B: Testar Seu Próprio Site

```bash
node src/agente.js --url https://seu-site.com
```

### Opção C: Usar Seu Arquivo Gherkin

```bash
node src/agente.js --arquivo testes/seu-teste.feature
```

### Opção D: Combinar URL + Arquivo

```bash
node src/agente.js --url https://seu-site.com --arquivo testes/seu-teste.feature
```

---

## 📸 Ver Resultados

Após executar, você terá:

```
📁 screenshots/          ← Fotos de cada ação
   ├── 01-pagina-inicial.png
   ├── 02-digitacao-1.png
   └── 03-clique-1.png

📁 relatorios/          ← Relatório JSON
   └── relatorio.json
```

---

## ✍️ Criar Seu Próprio Teste

### 1. Criar arquivo `.feature`

```bash
cat > testes/meu-teste.feature << 'EOF'
# language: pt-BR
Funcionalidade: Meu teste
  Como usuário
  Gostaria de testar funcionalidad
  Para validar o sistema

  Cenário: Validar funcionamento
    Quando a página carrega
    Então está funcionando
EOF
```

### 2. Executar

```bash
node src/agente.js --arquivo testes/meu-teste.feature
```

---

## 🎯 Problemas Comuns

### "Error: playwright not installed"

```bash
npx playwright install
npm install
```

### Página não carrega

Verifique:
1. URL está correta?
2. Site está online?
3. Aumentar timeout em `.env`: `TIMEOUT=60000`

### Elementos não encontrados

- Verifique o nome do elemento no seletor
- Use DevTools do navegador para inspecionar
- Aumente `SLOWMO` em `.env`

---

## 🚀 Próximo Passo

Leia [README.md](./README.md) para documentação completa! 📖

---

**Agora é só rodar `npm start` e vê a mágica acontecer!** ✨
