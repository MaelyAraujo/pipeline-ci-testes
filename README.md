# Pipeline CI — Testes Automatizados com GitHub Actions

## Sobre o Projeto
Pipeline de Integração Contínua desenvolvida como trabalho da pós-graduação,
utilizando **GitHub Actions** para executar testes automatizados com **Cypress**
e gerar relatórios de execução.

---

## Estrutura do Projeto
---

## Gatilhos da Pipeline

| Gatilho | Quando dispara |
|---|---|
| `push` | A cada push nas branches `main` ou `feature/**` |
| `workflow_dispatch` | Execução manual pela aba Actions do GitHub |
| `schedule` | Diariamente às 06:00 (horário de Brasília) |

---

## Conceitos Utilizados

### GitHub Actions
Plataforma de CI/CD integrada ao GitHub. Permite automatizar fluxos de trabalho
diretamente no repositório, sem necessidade de ferramentas externas.

### Workflow
Arquivo `.yml` dentro de `.github/workflows/` que define toda a pipeline:
gatilhos, jobs e steps.

### Jobs e Steps
- **Job**: unidade de trabalho que roda em uma máquina virtual (runner).
- **Step**: cada passo dentro de um job (checkout, instalar deps, rodar testes, etc.).

### Runners
Máquinas virtuais fornecidas pelo GitHub (`ubuntu-latest`) onde a pipeline executa.

### Artefatos
Arquivos gerados durante a pipeline e armazenados para consulta posterior.
Neste projeto, o relatório HTML dos testes é publicado como artefato com
retenção de 30 dias.

### Mochawesome
Reporter de testes que gera relatórios visuais em HTML e JSON, integrado
ao Cypress para exibir resultados de forma clara.

---

## Como Executar Manualmente

1. Acesse a aba **Actions** no repositório
2. Clique em **Pipeline CI - Testes Automatizados**
3. Clique em **Run workflow**
4. Preencha o motivo (opcional) e confirme

---

## Como Ver o Relatório

Após a execução:
1. Acesse a aba **Actions**
2. Clique na execução desejada
3. Na seção **Artifacts**, baixe o arquivo `relatorio-testes-N`
4. Extraia e abra o `index.html` no navegador