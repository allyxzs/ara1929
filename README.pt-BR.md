# ARA 1929 — Dessert Plating Planner

[English](README.md) · **[Português](README.pt-BR.md)** · [Español](README.es.md)

![demo](assets/demo.gif)

<img src="assets/logo.svg" alt="ARA 1929 logo" width="96">

> Componentes, texturas e uma pincelada confiante — equilibrado antes de tocar o prato.

## O que faz

O Dessert Plating Planner avalia uma sobremesa empratada em cinco dimensões — cobertura de papéis (base, creme, crocante, fruta, calda, guarnição), variedade de texturas, contraste de temperatura, equilíbrio doce–ácido e número de cores — e distribui os componentes num mapa de prato determinístico para a pincelada cair no lugar certo.

- Pontuação de equilíbrio em cinco dimensões, com sugestões concretas de papéis faltantes
- Mapa de prato determinístico: cada componente ganha x/y no prato
- Contraste de textura e temperatura contado, não só número de ingredientes
- Painel, CLI e API JSON local trilíngues EN/PT/ES; zero dependências

Demo offline determinística (dados fictícios fixos):

```bash
./bin/ara1929 demo
```

```json
{
  "verdict": "balanced",
  "score": 102,
  "dimensions": {
    "roles": 100,
    "textures": 100,
    "temperatures": 100,
    "sweetAcid": 111,
    "colors": 100
  },
  "missingRoles": [],
  "suggestions": [],
  "sweetAverage": 5.7,
  "acidPeak": 7,
  "kpis": [
    "102 / 100",
  ...
}
```

Print do painel local:

![print](assets/print.png)

Gráfico gerado pela própria ferramenta (comando `grafico`, reproduzível byte a byte):

![grafico](assets/grafico.svg)

## Como rodar

```bash
./bin/ara1929 --version
./bin/ara1929 demo
./bin/ara1929 plan exemplo/plating.json
./bin/ara1929 grafico assets/grafico.svg
./bin/ara1929 serve   # http://127.0.0.1:19290
```

Depois abra o painel, ou chame a API:

```bash
curl http://127.0.0.1:19290/api/health
curl http://127.0.0.1:19290/api/demo
curl -X POST http://127.0.0.1:19290/api/plan -H 'content-type: application/json' -d @exemplo/plating.json
```

## API (só local)

- `GET /api/health` → `{"ok":true,"agente":"ara1929","porta":19290}`
- `GET /api/demo` → deterministic demo result
- `POST /api/plan` → analysis of the JSON you send (see `exemplo/plating.json`)

## Testes

```bash
make check
```

## Privacidade

Tudo roda na sua máquina, ligado só em `127.0.0.1`. Sem contas, sem telemetria, sem chamadas de rede externa, zero dependências (só biblioteca padrão).

## Limites honestos

Limites honestos: a pontuação premia heurísticas de variedade e contraste, não sabor — quem decide é o seu paladar e o dos convidados. Os números de doce/acidez são suas estimativas de 0–10. Atenção a alergias e restrições de quem vai comer; esta ferramenta não verifica segurança de ingredientes.

## Licença

MIT — veja [LICENSE](LICENSE). Copyright (c) 2026 allyxzs.
