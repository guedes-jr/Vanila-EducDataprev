# Contribuindo

Obrigado por querer melhorar o Dataprev Study Desk.

## Fluxo sugerido

1. Crie uma branch a partir da principal.
2. Mantenha as mudancas pequenas e focadas.
3. Rode uma verificacao local antes de abrir pull request.
4. Descreva o que mudou e como testar.

## Verificacoes locais

```bash
node --check assets/js/app.js
python3 -m json.tool data/settings.json
python3 -m json.tool data/subjects.json
python3 -m json.tool data/study-plan.json
```

Para testar no navegador:

```bash
python3 -m http.server 5176
```

Abra `http://127.0.0.1:5176`.

## Padroes

- Evite dependencias se a solucao puder continuar vanilla.
- Mantenha dados configuraveis em `data/`.
- Mantenha materiais extensos em `materials/`.
- Preserve acessibilidade basica em botoes, formularios e estados interativos.
- Prefira textos curtos na interface.
