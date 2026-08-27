# Cenário de Testes — Web (E2E)

## 1. Objetivo

Documentar os cenários de teste automatizados que cobrem os fluxos de **Login** e de **Formulário de Consultoria** da aplicação web, servindo como referência para execução, manutenção e evolução da suíte de testes.

## 2. Tecnologias utilizadas

| Tecnologia | Função | Versão |
|---|---|---|
| [Node.js](https://nodejs.org) | Runtime para execução dos scripts e do Cypress | v26.5.0 (ambiente local) |
| [Cypress](https://www.cypress.io/) | Framework de testes end-to-end (E2E) | ^15.20.1 |
| [Mocha](https://mochajs.org/) / [Chai](https://www.chaijs.com/) | Test runner e asserções, embutidos no Cypress | bundled com Cypress |
| [cypress-file-upload](https://github.com/abramenal/cypress-file-upload) | Plugin usado para simular upload de arquivo (`cy.attachFile`) no formulário | ^5.0.8 |
| [start-server-and-test](https://github.com/bahmutov/start-server-and-test) | Sobe o servidor da aplicação e só então executa os testes, evitando falhas por app fora do ar | ^2.0.9 |
| [serve](https://github.com/vercel/serve) | Serve os arquivos estáticos de `dist/` como aplicação web em `http://localhost:3000` | ^14.2.4 |

Essas duas últimas dependências (`cypress-file-upload` e `start-server-and-test`) foram adicionadas ao `package.json` como `devDependencies`, pois eram necessárias para: (a) habilitar o passo de upload de arquivo que estava comentado em `form.cy.js`, e (b) permitir rodar a suíte completa com um único comando, sem precisar subir o servidor manualmente antes.

## 3. Ambiente de testes

- **Aplicação sob teste:** SPA estática servida a partir de `dist/`, disponível em `http://localhost:3000`.
- **Viewport:** `macbook-16` (definido nos testes de login).
- **Execução:**
  - `npm run cy:open` — abre o Cypress em modo interativo (requer o servidor já rodando via `npm run dev`).
  - `npm run cy:run` — executa a suíte em modo headless (requer o servidor já rodando).
  - `npm test` — sobe o servidor (`dev`) e executa a suíte automaticamente (`cy:run`), encerrando o servidor ao final.

> **Observação (Windows 11 24H2+):** em builds do Windows que removeram o `wmic.exe` (usado internamente pelo Cypress/`start-server-and-test` para encerrar processos), o comando `npm test` pode reportar um erro `spawn wmic.exe ENOENT` **após** a mensagem "All specs passed!" — trata-se de uma falha na limpeza do processo do servidor, não uma falha de teste. Os resultados exibidos no relatório do Cypress (specs/tests passando) são a fonte de verdade.

**Execução validada em 2026-08-27:** `npm test` — **7/7 testes passando** (2 em `form.cy.js`, 5 em `login.cy.js`).


## 4. Cenários de teste

### 4.1 Módulo: Login
**Arquivo:** `cypress/e2e/login.cy.js`

| ID | Cenário | Pré-condições | Dados de entrada | Passos | Resultado esperado |
|---|---|---|---|---|---|
| LOGIN-01 | Login inválido | App carregada em `/` | email: `email@email.com`, senha: `123456` | 1. Preencher email e senha<br>2. Clicar em "Entrar" | Mensagem "Acesso negado! Tente novamente." é exibida |
| LOGIN-02 | Login válido | App carregada em `/` | email: `4DM@gmail.com`, senha: `4DM` | 1. Preencher email e senha<br>2. Clicar em "Entrar" | Usuário é redirecionado e "Dashboard" fica visível |
| LOGIN-03 | Validar campo de email em branco | App carregada em `/` | email: (vazio), senha: `4DM` | 1. Preencher apenas a senha<br>2. Clicar em "Entrar" | Mensagem "Ei, não esqueça de digitar seu email!" é exibida |
| LOGIN-04 | Senha incorreta | App carregada em `/` | email: `4DM@gmail.com`, senha: `4DMDAW` | 1. Preencher email e senha incorreta<br>2. Clicar em "Entrar" | Mensagem "Acesso negado! Tente novamente." é exibida |
| LOGIN-05 | Senha em branco | App carregada em `/` | email: `4DM@gmail.com`, senha: (vazio) | 1. Preencher apenas o email<br>2. Clicar em "Entrar" | Mensagem "Você precisa de uma senha para entrar! 🔒" é exibida em vermelho (`rgb(248, 113, 113)`) |

### 4.2 Módulo: Formulário de Consultoria
**Arquivo:** `cypress/e2e/form.cy.js`

| ID | Cenário | Pré-condições | Passos resumidos | Resultado esperado |
|---|---|---|---|---|
| FORM-01 | Preenchimento e envio completo do formulário de consultoria | Login realizado com sucesso (`4DM@gmail.com` / `4DM`) | 1. Acessar "Formulários"<br>2. Confirmar título "Consultoria"<br>3. Preencher nome, email e telefone<br>4. Selecionar "In Company" no select<br>5. Marcar "Pessoa Jurídica" (e validar que "Pessoa Física" não fica marcada)<br>6. Preencher documento<br>7. Marcar canais "Instagram", "LinkedIn" e "Indicação de Amigo"<br>8. Anexar arquivo (`arquivo-teste.pdf`)<br>9. Preencher descrição no textarea<br>10. Adicionar tecnologias "Cypress" e "JavaScript"<br>11. Aceitar termos de uso<br>12. Clicar em "Enviar formulário" | Botão "Enviar formulário" fica habilitado antes do clique; mensagem "Sucesso!" é exibida após o envio |
| FORM-02 | Validar campos obrigatórios em branco | Login realizado com sucesso (`4DM@gmail.com` / `4DM`) | 1. Acessar "Formulários"<br>2. Sem preencher nada, clicar direto em "Enviar formulário" (botão já vem habilitado) | As mensagens "Digite nome e sobrenome", "Informe um email válido" e "Você precisa aceitar os termos de uso" são exibidas; a mensagem "Sucesso!" não aparece. Telefone, CPF e demais campos não têm validação obrigatória |

## 5. Fora do escopo / observações

- Não há, até o momento, testes cobrindo campos obrigatórios do formulário isoladamente (ex.: envio sem aceitar os termos, sem anexo, ou com campos em branco) — candidatos a novos cenários (`FORM-02`, `FORM-03`, ...).
- Não há testes de responsividade além do viewport `macbook-16`.
- Não há testes de API/backend — a suíte cobre apenas a camada de UI (E2E).