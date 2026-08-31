# Entre dos lenguas

Aplicación piloto para estudiar distancia emocional en personas bilingües español–inglés. Presenta frases breves en ambos idiomas, registra activación, valencia, lectura, comprensión y perfil lingüístico, y evita mostrar a una persona las dos traducciones del mismo estímulo.

Aplicación publicada: <https://hromo-parra.github.io/bilinguismo-emocion/>

## Diseño

- Diseño intra-sujeto español/inglés.
- 24 estímulos por participante: 12 del conjunto A y 12 del B.
- Cuatro grupos de contrabalanceo para idioma, conjunto y orden.
- Cuatro estímulos de alta activación, cuatro de baja activación y cuatro neutrales por bloque.
- Activación 1–9 como resultado primario.
- Valencia 1–9 y tiempo de lectura como resultados secundarios.
- Comprensión ocasional y registro de pérdida de foco.
- Perfil bilingüe con edad de adquisición y dominio continuo.

## Estado científico

Los textos y traducciones son **borradores para pilotaje técnico**. No deben utilizarse en una recolección confirmatoria antes de traducción inversa independiente, revisión bilingüe y pilotaje de equivalencia semántica y afectiva.

## Datos

Los resultados se guardan en IndexedDB, sólo en el navegador utilizado. El modo investigador exporta CSV de ensayos, CSV descriptivo y respaldo JSON. GitHub Pages no recibe ni almacena las respuestas.

## Verificación

```bash
npm test
npm run check
```

No requiere dependencias ni compilación. Puede publicarse directamente en GitHub Pages.

## Documentos

- `PROTOCOL.md`: protocolo implementado y decisiones pendientes.
- `STIMULUS_MATRIX.md`: matriz y proceso de validación.
- `DATA_DICTIONARY.md`: variables exportadas.
- `MANUAL-DE-APLICACION.md`: guía de uso y respaldo.
