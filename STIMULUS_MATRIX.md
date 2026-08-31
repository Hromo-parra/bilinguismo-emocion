# Matriz de estímulos

La matriz fuente está en `src/stimuli.js`. Contiene:

`id`, `set`, `category`, `valence_band`, `es`, `en`, `expected_valence`, `expected_arousal`, `word_count_es`, `word_count_en`, `translation_status`.

Hay 12 estímulos por conjunto:

- cuatro de alta activación;
- cuatro de baja activación;
- cuatro neutrales.

Las expectativas de valencia y activación son etiquetas de diseño, no resultados normativos. Todos los registros tienen el estado `draft_pending_back_translation`.

## Flujo requerido de validación

1. Revisar contenido y evitar ambigüedad cultural.
2. Traducir al segundo idioma.
3. Realizar traducción inversa por otra persona.
4. Resolver discrepancias sin consultar las hipótesis específicas.
5. Pilotear cada versión por separado.
6. Comparar comprensión, familiaridad, valencia y activación.
7. Sustituir o ajustar pares no equivalentes.
8. Congelar la matriz y registrar su versión antes del estudio principal.
