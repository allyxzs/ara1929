# ARA 1929 — Dessert Plating Planner

[English](README.md) · [Português](README.pt-BR.md) · **[Español](README.es.md)**

![demo](assets/demo.gif)

<img src="assets/logo.svg" alt="ARA 1929 logo" width="96">

> Componentes, texturas y un trazo seguro — equilibrado antes de tocar el plato.

## Qué hace

Dessert Plating Planner evalúa un postre emplatado en cinco dimensiones — cobertura de roles (base, crema, crujiente, fruta, salsa, guarnición), variedad de texturas, contraste de temperatura, equilibrio dulce–ácido y número de colores — y distribuye los componentes en un mapa de plato determinista para que el trazo caiga donde debe.

- Puntuación de equilibrio en cinco dimensiones, con sugerencias concretas de roles faltantes
- Mapa de plato determinista: cada componente obtiene x/y en el plato
- Contraste de textura y temperatura contado, no solo número de ingredientes
- Panel, CLI y API JSON local trilingües EN/PT/ES; cero dependencias

Demo offline determinista (datos ficticios fijos):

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

Captura del panel local:

![print](assets/print.png)

Gráfico generado por la propia herramienta (comando `grafico`, reproducible byte a byte):

![grafico](assets/grafico.svg)

## Cómo ejecutarlo

```bash
./bin/ara1929 --version
./bin/ara1929 demo
./bin/ara1929 plan exemplo/plating.json
./bin/ara1929 grafico assets/grafico.svg
./bin/ara1929 serve   # http://127.0.0.1:19290
```

Luego abre el panel, o llama a la API:

```bash
curl http://127.0.0.1:19290/api/health
curl http://127.0.0.1:19290/api/demo
curl -X POST http://127.0.0.1:19290/api/plan -H 'content-type: application/json' -d @exemplo/plating.json
```

## API (solo local)

- `GET /api/health` → `{"ok":true,"agente":"ara1929","porta":19290}`
- `GET /api/demo` → deterministic demo result
- `POST /api/plan` → analysis of the JSON you send (see `exemplo/plating.json`)

## Pruebas

```bash
make check
```

## Privacidad

Todo se ejecuta en tu máquina, enlazado solo a `127.0.0.1`. Sin cuentas, sin telemetría, sin llamadas de red externas, cero dependencias (solo biblioteca estándar).

## Límites honestos

Límites honestos: la puntuación premia heurísticas de variedad y contraste, no el sabor — deciden tu paladar y el de tus invitados. Los números de dulce/acidez son tus estimaciones de 0–10. Atención a alergias y restricciones de quien lo coma; esta herramienta no verifica la seguridad de los ingredientes.

## Licencia

MIT — ver [LICENSE](LICENSE). Copyright (c) 2026 allyxzs.
