# Projeto *Pet Registration API* com Testes de Carga K6

## Visão geral
O repositório contém:

1. **API REST** para cadastro de usuários e pets.
2. **Testes de carga** escritos em **k6** para avaliar a performance da API.

A API em si está localizada em `api/`. O repositório foi organizado em sub‑diretórios para separar claramente os componentes de produção, testes e carga.

---

## Estrutura de pastas
```
├─ github/              # CI
├─ api/                 # Código da API
├─ support/             # Arquivos/pastas com funcionalidades
├─ k6/                  # Scripts de testes do K6
│  ├─ test.js
│  ├─ test-stages.js
│  ├─ test-stages-thresholds.js 
│  └─ test-stages-thresholds-api-pets.js

```

---

## Como iniciar a API
```bash
# Navegar até o diretório da API
cd api

# Instalar dependências
npm install

# Executar a API (porta padrão 3000)
npm run start-rest
# ou
npm start
```
A API ficará disponível em `http://localhost:3000`. O Swagger UI pode ser acessado em `http://localhost:3000/api-docs`.

---


## Testes de carga com k6
Os testes de carga estão no diretório `k6/`. Cada arquivo representa um cenário diferente:

- **test.js** – Simula 10 usuários simultâneos por 5 s.
- **test‑stages.js** – Varia a carga em etapas definidas.
- **test‑stages‑thresholds.js** – Além das etapas, aplica thresholds de performance.

Para executar um teste:
```bash
# Exemplo: executar o teste principal
k6 run test-stages-thresholds-api-pets.js
```

Os resultados são impressos no console e podem ser exportados para arquivos JSON ou HTML conforme a documentação do k6.

---

## Disparando a GitHub Action manualmente / Triggering GitHub Action manually

🇧🇷 Para acionar o workflow sem alterar nenhum arquivo do projeto, execute um commit vazio:  
🇺🇸 To trigger the workflow without modifying any project files, run an empty commit:

```bash
git commit --allow-empty -m "chore: trigger github action" && git push
```

> 🇧🇷 *O parâmetro `--allow-empty` cria um commit sem alterações de código, suficiente para o GitHub detectar um novo `push` e iniciar a pipeline.*  
> 🇺🇸 *The `--allow-empty` flag creates a commit with no code changes, which is enough for GitHub to detect a new `push` event and start the pipeline.*
