window.DEMO_CONFIG = {
  team: 'Equipo 7 · Bilingüismo', title: 'Entre dos lenguas', duration: '2 minutos',
  intro: 'Observa cómo una persona bilingüe valora frases en español e inglés en un recorrido corto de ejemplo.',
  outro: 'Los textos actuales son estímulos de pilotaje técnico y necesitan revisión bilingüe y pruebas de equivalencia antes de un estudio confirmatorio.',
  steps: [
    {type:'info', title:'Presentación contrabalanceada', text:'Cada participante ve frases de ambos idiomas, pero no las dos traducciones del mismo estímulo.', points:['El idioma y el orden se distribuyen entre cuatro grupos.','Se recoge un perfil lingüístico.','También se registran comprensión y pérdida de foco.']},
    {type:'scale', title:'Frase en español', text:'Valora la activación emocional que te produce esta frase de demostración.', prompt:'«Recibiste una noticia inesperada»', min:1,max:9,value:5,left:'1 · Muy baja',right:'9 · Muy alta'},
    {type:'scale', title:'Phrase in English', text:'Ahora valora una frase distinta en inglés.', prompt:'«You found a familiar photograph»', min:1,max:9,value:5,left:'1 · Very low',right:'9 · Very high'},
    {type:'choice', title:'Comprobación de comprensión', text:'En algunos ensayos se verifica si se entendió la frase.', question:'¿Entendiste el significado de las frases?', options:['Sí, ambas','Solo una','No estoy seguro'], feedback:'La app registra esta respuesta para revisar la calidad de la medición.'}
  ]
};
