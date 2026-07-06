# Dataprev Study Desk

Interface web vanilla para organizar, ler, revisar e planejar estudos para o concurso DATAPREV 2026 - Perfil 3: Desenvolvimento de Software.

O projeto nao usa framework, build step ou dependencias. Ele carrega arquivos Markdown locais, usa arquivos JSON para configuracao e salva progresso, favoritos, tema e rotina de estudos no `localStorage` do navegador.

## Funcionalidades

- Leitura dos materiais por disciplina.
- Navegacao por topicos extraidos dos arquivos Markdown.
- Busca dentro da disciplina ativa.
- Modo conteudo, revisao e questoes.
- Favoritos e topicos concluidos.
- Timer de foco configuravel.
- Tema claro/escuro com preferencia salva.
- Ferramenta de planejamento semanal de estudos.
- Modelo inicial de rotina carregado por JSON.
- Layout responsivo para desktop e mobile.

## Estrutura

```text
.
├── index.html
├── assets/
│   ├── css/
│   │   └── styles.css
│   └── js/
│       └── app.js
├── data/
│   ├── settings.json
│   ├── study-plan.json
│   └── subjects.json
└── materials/
    └── DATAPREV_2026_*.md
```

## Como rodar localmente

Como o app usa `fetch` para carregar JSON e Markdown, rode um servidor local na raiz do projeto:

```bash
python3 -m http.server 5176
```

Depois abra:

```text
http://127.0.0.1:5176
```

## Como configurar disciplinas

Edite `data/subjects.json`.

Cada item aponta para um arquivo Markdown em `materials/`:

```json
{
  "id": "banco",
  "title": "Banco de Dados",
  "file": "materials/DATAPREV_2026_Banco_de_Dados_FGV_Versao_Ampliada.md",
  "color": "#ea580c"
}
```

## Como configurar planejamento

Edite `data/study-plan.json` para alterar:

- dias da semana;
- tipos de atividade;
- rotina inicial carregada pelo botao `Carregar modelo`.

A rotina personalizada criada pelo usuario fica salva no navegador, em `localStorage`.

## Publicar no GitHub Pages

Este projeto pode ser publicado como site estatico pelo workflow em `.github/workflows/pages.yml`:

1. Suba o repositorio no GitHub.
2. Abra `Settings > Pages`.
3. Em `Build and deployment`, selecione `GitHub Actions`.
4. Faca push na branch `main`.
5. Abra a aba `Actions` e acompanhe o workflow `Deploy GitHub Pages`.

O arquivo `.nojekyll` foi incluido para evitar processamento automatico pelo Jekyll.

### Erro comum no deploy

Se aparecer `Error: Deployment failed, try again later` no passo `actions/deploy-pages`, confira:

- Em `Settings > Pages`, a origem precisa estar como `GitHub Actions`.
- O workflow usado deve estar na branch `main`.
- O job precisa das permissoes `pages: write` e `id-token: write`.
- O artifact precisa ser enviado antes do deploy com `actions/upload-pages-artifact`.
- Se houver outro workflow antigo de Pages no repositorio, desative ou remova para evitar deploys concorrentes.

O aviso sobre `punycode` e apenas um `DeprecationWarning` do Node usado por alguma dependencia da action; ele nao costuma ser a causa da falha.

## Aviso

Este projeto e um material independente de estudos. Ele nao e oficial da DATAPREV, da FGV ou de qualquer banca/organizacao publica.

## Licenca

Distribuido sob a licenca MIT. Veja `LICENSE`.
