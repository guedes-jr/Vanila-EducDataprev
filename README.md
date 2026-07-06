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

Este projeto pode ser publicado como site estatico:

1. Suba o repositorio no GitHub.
2. Abra `Settings > Pages`.
3. Em `Build and deployment`, selecione `Deploy from a branch`.
4. Escolha a branch principal e a pasta `/root`.
5. Salve e aguarde a URL ser gerada.

O arquivo `.nojekyll` foi incluido para evitar processamento automatico pelo Jekyll.

## Aviso

Este projeto e um material independente de estudos. Ele nao e oficial da DATAPREV, da FGV ou de qualquer banca/organizacao publica.

## Licenca

Distribuido sob a licenca MIT. Veja `LICENSE`.
