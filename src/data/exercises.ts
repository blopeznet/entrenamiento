import type { Exercise, ExerciseId } from './types'

export const EXERCISES: Record<ExerciseId, Exercise> = {
  "press": {
    "id": "press",
    "load": "2 mancuernas",
    "title": "Press de hombros sentado",
    "muscle": "Hombros (deltoides) y tríceps",
    "tempo": "1s subir · 3s bajar",
    "restSeries": 60,
    "restNextExercise": 90,
    "shortTag": "Ambos brazos juntos",
    "instructions": [
      "Apoya toda la espalda en el respaldo de la silla y coloca el pie lesionado apoyado en otra silla o en un cojín.",
      "Sujeta las dos mancuernas a la altura de tus orejas con las palmas mirando hacia adelante.",
      "Empuja hacia arriba hasta casi estirar los brazos (sin chocar las pesas) y baja despacio contando 3 segundos."
    ],
    "mistake": "No arquees la zona lumbar separándola del respaldo ni empujes con las piernas contra el suelo.",
    "prescriptionUnit": "Series × Reps",
    "videoUrl": "https://www.youtube.com/watch?v=IuR427toLXE",
    "isEms": false,
    "note": null
  },
  "row": {
    "id": "row",
    "load": "2 mancuernas",
    "title": "Remo inclinado sentado",
    "muscle": "Espalda alta, dorsal y postura",
    "tempo": "1s tirar · 3s bajar",
    "restSeries": 60,
    "restNextExercise": 90,
    "shortTag": "AMBOS BRAZOS A LA VEZ",
    "instructions": [
      "Siéntate hacia el borde de la silla e inclina el torso hacia adelante (~40°) con la espalda recta (o apoya el pecho en tus muslos).",
      "Deja colgar ambos brazos con las mancuernas a los lados de tus muslos.",
      "Tira con AMBOS BRAZOS A LA VEZ hacia tus caderas llevando los codos atrás, junta omóplatos 1 seg y baja en 3 segundos."
    ],
    "mistake": "No encorves los hombros ni redondees la espalda baja; descarga apoyando el pecho en los muslos si lo necesitas.",
    "prescriptionUnit": "Ambos brazos",
    "videoUrl": "https://www.youtube.com/watch?v=pcmbjx6hROQ",
    "isEms": false,
    "note": {
      "tone": "sky",
      "title": "AMBOS BRAZOS A LA VEZ",
      "text": "Cada repetición es un tirón conjunto con las dos mancuernas a la vez (ej. 10 reps = 10 tirones conjuntos, no 10 por brazo). Si notas tensión lumbar, apoya el pecho sobre tus muslos."
    }
  },
  "curl": {
    "id": "curl",
    "load": "2 mancuernas",
    "title": "Curl de bíceps sentado",
    "muscle": "Bíceps y antebrazos",
    "tempo": "1s subir · 3s bajar",
    "restSeries": 45,
    "restNextExercise": 90,
    "shortTag": "Ambos brazos juntos",
    "instructions": [
      "Siéntate con la espalda recta apoyada en el respaldo y los brazos estirados a los lados del asiento.",
      "Pega los codos a tus costillas; las palmas miran hacia adelante o hacia tus muslos.",
      "Sube ambas mancuernas doblando solo los codos hasta acercarlas a los hombros y baja muy lento en 3 segundos."
    ],
    "mistake": "No balancees el tronco hacia atrás para ayudarte a subir ni adelantes los codos.",
    "prescriptionUnit": "Series × Reps",
    "videoUrl": "https://www.youtube.com/watch?v=96O5mvyblQM",
    "isEms": false,
    "note": null
  },
  "triceps": {
    "id": "triceps",
    "load": "1 mancuerna de 2,5 kg",
    "title": "Extensión de tríceps tras nuca (a un brazo)",
    "muscle": "Tríceps (parte posterior del brazo)",
    "tempo": "1s subir · 3s bajar",
    "restSeries": 45,
    "restNextExercise": 90,
    "shortTag": "POR CADA BRAZO",
    "instructions": [
      "Sube una mancuerna por encima de la cabeza con el brazo estirado; sujeta suavemente ese codo con tu mano libre.",
      "Dobla el codo dejando bajar la mancuerna por detrás de la cabeza en 3 segundos hasta que el antebrazo quede horizontal.",
      "Vuelve a estirar hacia el techo apretando el tríceps. Al terminar las repeticiones de ese brazo, cambia al otro antes de descansar."
    ],
    "mistake": "Evita que el codo se abra hacia afuera o golpearte suavemente la nuca al bajar.",
    "prescriptionUnit": "Por cada brazo",
    "videoUrl": "https://www.youtube.com/watch?v=coIVBY_B7C4",
    "isEms": false,
    "note": {
      "tone": "violet",
      "title": "POR CADA BRAZO",
      "text": "Haz las repeticiones indicadas con un brazo y luego repítelas con el otro brazo para completar 1 serie (ej. Serie 1 = 10 con el derecho + 10 con el izquierdo)."
    }
  },
  "lateral": {
    "id": "lateral",
    "load": "2 mancuernas",
    "title": "Elevaciones laterales sentado",
    "muscle": "Hombro lateral (anchura y estabilidad)",
    "tempo": "1s subir · 3s bajar",
    "restSeries": 45,
    "restNextExercise": 60,
    "shortTag": "Ambos brazos juntos",
    "instructions": [
      "Sentado erguido en la silla con los brazos colgando a los lados y los codos ligeramente doblados (no rígidos).",
      "Abre ambos brazos hacia los lados dibujando una 'T' hasta que las manos lleguen justo a la altura de tus hombros.",
      "Haz una breve pausa arriba y baja controlando en 3 segundos sin dejar caer el peso."
    ],
    "mistake": "No subas las manos por encima de los hombros ni encojas los trapecios hacia las orejas.",
    "prescriptionUnit": "Series × Reps",
    "videoUrl": "https://www.youtube.com/watch?v=Vh_Kjw3O-DQ",
    "isEms": false,
    "note": null
  },
  "front_raise": {
    "id": "front_raise",
    "load": "2 mancuernas",
    "title": "Elevaciones frontales sentado",
    "muscle": "Hombro anterior (deltoides frontal)",
    "tempo": "1s subir · 3s bajar",
    "restSeries": 45,
    "restNextExercise": 75,
    "shortTag": "Ambos brazos juntos",
    "instructions": [
      "Siéntate con la espalda apoyada en el respaldo y un pie elevado en descarga.",
      "Sujeta las mancuernas frente a tus muslos con las palmas mirando hacia ti o hacia adentro.",
      "Sube los brazos extendidos (con leve flexión en codos) hasta la altura de los hombros y baja en 3 segundos."
    ],
    "mistake": "No balancees el tronco hacia atrás ni superes la altura de los hombros.",
    "prescriptionUnit": "Series × Reps",
    "videoUrl": "https://www.youtube.com/watch?v=vMfLbnc-xhs",
    "isEms": false,
    "note": null
  },
  "hammer_curl": {
    "id": "hammer_curl",
    "load": "2 mancuernas",
    "title": "Curl martillo sentado",
    "muscle": "Braquiorradial, bíceps y antebrazo",
    "tempo": "1s subir · 3s bajar",
    "restSeries": 45,
    "restNextExercise": 75,
    "shortTag": "Agarre neutro (pulgares arriba)",
    "instructions": [
      "Siéntate con el torso estable y los codos pegados a las costillas con las palmas mirándose entre sí (agarre neutro).",
      "Sube las mancuernas doblando los codos sin girar las muñecas hasta acercarlas a los hombros.",
      "Frena la bajada durante 3 segundos hasta estirar casi por completo los brazos."
    ],
    "mistake": "No balances el tronco ni dejes que los codos se desplacen hacia adelante.",
    "prescriptionUnit": "Series × Reps",
    "videoUrl": "https://www.youtube.com/watch?v=zF2VlVIn74Y",
    "isEms": false,
    "note": null
  },
  "rear_delt": {
    "id": "rear_delt",
    "load": "2 mancuernas",
    "title": "Pájaro / Deltoides posterior sentado",
    "muscle": "Hombro posterior y romboides",
    "tempo": "1s abrir · 3s bajar",
    "restSeries": 60,
    "restNextExercise": 75,
    "shortTag": "Torso inclinado · Ambos brazos",
    "instructions": [
      "Siéntate con los pies seguros (uno apoyado, el otro en descarga) e inclina el torso hacia adelante.",
      "Lleva las mancuernas por detrás de tus pantorrillas o tobillos con los codos ligeramente flexionados.",
      "Abre ambos brazos hacia los lados apretando la parte trasera del hombro y baja despacio en 3 segundos."
    ],
    "mistake": "No uses impulso explosivo ni encojas los hombros hacia las orejas.",
    "prescriptionUnit": "Series × Reps",
    "videoUrl": "https://www.youtube.com/watch?v=KoRDmXocJII",
    "isEms": false,
    "note": {
      "tone": "sky",
      "title": "AMBOS BRAZOS A LA VEZ",
      "text": "Inclina el torso hacia adelante manteniendo la espalda neutra (o apoya el pecho en los muslos) y abre ambos brazos hacia afuera con codos semidoblados."
    }
  },
  "pullover": {
    "id": "pullover",
    "load": "1 mancuerna de 2,5 kg",
    "title": "Pullover con mancuerna sentado",
    "muscle": "Dorsal, pectoral y estabilidad del core",
    "tempo": "1s tirar · 3s extender",
    "restSeries": 60,
    "restNextExercise": 75,
    "shortTag": "Brazos juntos · Control de core",
    "instructions": [
      "Siéntate con la espalda erguida y el core ligeramente activado; sujeta la mancuerna con ambas manos.",
      "Lleva los brazos hacia arriba y ligeramente atrás en 3 segundos hasta sentir estiramiento controlado sin forzar hombros.",
      "Trae el peso de vuelta hacia el frente/pecho manteniendo los codos con una ligera flexión constante."
    ],
    "mistake": "No dejes que las costillas se disparen hacia adelante ni fuerces el rango si notas tirón en el hombro.",
    "prescriptionUnit": "Series × Reps",
    "videoUrl": "https://www.youtube.com/watch?v=5lbvUCXfDU0",
    "isEms": false,
    "note": {
      "tone": "sky",
      "title": "CONTROL DE TRONCO",
      "text": "Sujeta una o dos mancuernas con ambos brazos semidoblados y mantén las costillas recogidas sin arquear la espalda baja."
    }
  },
  "arnold_press": {
    "id": "arnold_press",
    "load": "2 mancuernas",
    "title": "Press Arnold sentado",
    "muscle": "Hombros (los tres haces) y tríceps",
    "tempo": "2s subir girando · 3s bajar",
    "restSeries": 90,
    "restNextExercise": 90,
    "shortTag": "Ambos brazos juntos",
    "instructions": [
      "Siéntate con toda la espalda en el respaldo; el pie lesionado, apoyado en otra silla o en un cojín, sin hacer fuerza.",
      "Mancuernas frente a los hombros, palmas hacia ti.",
      "Sube girando las muñecas hasta acabar con las palmas al frente; baja deshaciendo el giro."
    ],
    "mistake": "No arquees la lumbar ni empujes con las piernas.",
    "prescriptionUnit": "Series × Reps",
    "videoUrl": null,
    "isEms": false,
    "note": null
  },
  "plate_press": {
    "id": "plate_press",
    "load": "Disco de 5 kg",
    "title": "Press de pecho con disco al frente",
    "muscle": "Pectoral, hombro anterior y tríceps",
    "tempo": "2s empujar · 3s volver",
    "restSeries": 60,
    "restNextExercise": 75,
    "shortTag": "Apretando el disco",
    "instructions": [
      "Siéntate con toda la espalda en el respaldo; el pie lesionado, apoyado en otra silla o en un cojín, sin hacer fuerza.",
      "Sujeta el disco de 5 kg entre las palmas, pegado al pecho, apretando hacia dentro.",
      "Empuja al frente hasta casi estirar los brazos sin dejar de apretar y vuelve despacio."
    ],
    "mistake": "No dejes de apretar el disco ni separes la espalda del respaldo.",
    "prescriptionUnit": "Series × Reps",
    "videoUrl": null,
    "isEms": false,
    "note": null
  },
  "scaption": {
    "id": "scaption",
    "load": "2 mancuernas",
    "title": "Elevación en Y (plano escapular)",
    "muscle": "Hombro y estabilidad de la escápula",
    "tempo": "1s subir · 3s bajar",
    "restSeries": 45,
    "restNextExercise": 75,
    "shortTag": "Ligero · Pulgares arriba",
    "instructions": [
      "Siéntate con toda la espalda en el respaldo; el pie lesionado, apoyado en otra silla o en un cojín, sin hacer fuerza.",
      "Mancuernas a los lados, pulgares hacia arriba.",
      "Sube en diagonal (entre frente y lateral), formando una Y, hasta la altura de los hombros."
    ],
    "mistake": "No subas por encima del hombro ni encojas los trapecios.",
    "prescriptionUnit": "Series × Reps",
    "videoUrl": null,
    "isEms": false,
    "note": null
  },
  "plate_triceps": {
    "id": "plate_triceps",
    "load": "Disco de 5 kg",
    "title": "Extensión de tríceps con disco (dos manos)",
    "muscle": "Tríceps",
    "tempo": "1s subir · 3s bajar",
    "restSeries": 60,
    "restNextExercise": 90,
    "shortTag": "Ambas manos",
    "instructions": [
      "Siéntate erguido, core activo.",
      "Sujeta el disco de 5 kg con ambas manos sobre la cabeza.",
      "Baja por detrás de la cabeza doblando solo los codos y estira de nuevo."
    ],
    "mistake": "No abras los codos ni arquees la lumbar.",
    "prescriptionUnit": "Series × Reps",
    "videoUrl": null,
    "isEms": false,
    "note": null
  },
  "plate_twist": {
    "id": "plate_twist",
    "load": "Disco de 5 kg",
    "title": "Giro de tronco con disco",
    "muscle": "Oblicuos y core",
    "tempo": "2s por lado, sin impulso",
    "restSeries": 45,
    "restNextExercise": 60,
    "shortTag": "POR CADA LADO",
    "instructions": [
      "Siéntate con la espalda erguida, algo separada del respaldo; el pie lesionado, apoyado en otra silla o en un cojín, sin hacer fuerza.",
      "Sujeta el disco junto al abdomen con los codos pegados.",
      "Gira el tronco a un lado, vuelve al centro y gira al otro. La cadera no se mueve."
    ],
    "mistake": "No gires con impulso ni empujes con los pies.",
    "prescriptionUnit": "Por lado",
    "videoUrl": null,
    "isEms": false,
    "note": null
  },
  "reverse_row": {
    "id": "reverse_row",
    "load": "2 mancuernas",
    "title": "Remo supino inclinado sentado",
    "muscle": "Dorsal, espalda media y bíceps",
    "tempo": "1s tirar · 3s bajar",
    "restSeries": 90,
    "restNextExercise": 90,
    "shortTag": "Palmas al frente · Ambos brazos",
    "instructions": [
      "Siéntate hacia el borde de la silla e inclina el torso ~40° con la espalda recta (o apoya el pecho en los muslos).",
      "Mancuernas colgando, palmas mirando al frente.",
      "Tira de ambas hacia la cadera con los codos pegados, junta omóplatos 1 s y baja."
    ],
    "mistake": "No redondees la espalda baja ni tires con impulso.",
    "prescriptionUnit": "Series × Reps",
    "videoUrl": null,
    "isEms": false,
    "note": null
  },
  "zottman_curl": {
    "id": "zottman_curl",
    "load": "2 mancuernas",
    "title": "Curl Zottman sentado",
    "muscle": "Bíceps y antebrazo",
    "tempo": "1s subir · 3s bajar",
    "restSeries": 60,
    "restNextExercise": 75,
    "shortTag": "Giro arriba",
    "instructions": [
      "Siéntate con toda la espalda en el respaldo; el pie lesionado, apoyado en otra silla o en un cojín, sin hacer fuerza.",
      "Sube las mancuernas con las palmas hacia arriba.",
      "Arriba gira las palmas hacia abajo, baja en 3 s y vuelve a girar al final."
    ],
    "mistake": "No muevas los codos ni balancees el tronco.",
    "prescriptionUnit": "Series × Reps",
    "videoUrl": null,
    "isEms": false,
    "note": null
  },
  "external_rotation": {
    "id": "external_rotation",
    "load": "2 mancuernas",
    "title": "Rotación externa en W",
    "muscle": "Manguito rotador y postura",
    "tempo": "2s abrir · 2s volver",
    "restSeries": 45,
    "restNextExercise": 60,
    "shortTag": "Ligero · Cuida el hombro",
    "instructions": [
      "Siéntate con toda la espalda en el respaldo; el pie lesionado, apoyado en otra silla o en un cojín, sin hacer fuerza.",
      "Codos doblados a 90° y pegados a las costillas, palmas arriba, mancuernas.",
      "Abre los antebrazos hacia fuera formando una W y vuelve despacio."
    ],
    "mistake": "No separes los codos del cuerpo ni fuerces el rango.",
    "prescriptionUnit": "Series × Reps",
    "videoUrl": null,
    "isEms": false,
    "note": null
  },
  "shrug": {
    "id": "shrug",
    "load": "2 mancuernas",
    "title": "Encogimientos de hombros sentado",
    "muscle": "Trapecio",
    "tempo": "1s subir · 1s pausa · 3s bajar",
    "restSeries": 60,
    "restNextExercise": 75,
    "shortTag": "Ambos brazos juntos",
    "instructions": [
      "Siéntate erguido con las mancuernas colgando a los lados.",
      "Sube los hombros en vertical hacia las orejas, sin doblar los codos.",
      "Aguanta 1 s y baja en 3 s."
    ],
    "mistake": "No hagas círculos con los hombros ni adelantes la cabeza.",
    "prescriptionUnit": "Series × Reps",
    "videoUrl": null,
    "isEms": false,
    "note": null
  },
  "plate_halo": {
    "id": "plate_halo",
    "load": "Disco de 5 kg",
    "title": "Halo con disco",
    "muscle": "Core y movilidad de hombro",
    "tempo": "3–4s por vuelta",
    "restSeries": 45,
    "restNextExercise": 60,
    "shortTag": "POR CADA SENTIDO",
    "instructions": [
      "Siéntate erguido, costillas recogidas.",
      "Sujeta el disco de 5 kg frente al pecho.",
      "Rodea la cabeza con el disco en círculo lento; completa las vueltas y cambia de sentido."
    ],
    "mistake": "No muevas el tronco ni acerques el disco a la nuca con impulso.",
    "prescriptionUnit": "Por sentido",
    "videoUrl": null,
    "isEms": false,
    "note": null
  },
  "ems": {
    "id": "ems",
    "load": null,
    "title": "Cinturón abdominal EMS",
    "muscle": "Zona media / Core (activación en reposo)",
    "tempo": "15–20 min · Intensidad cómoda",
    "restSeries": 60,
    "restNextExercise": 60,
    "shortTag": "15–20 min en reposo",
    "instructions": [
      "Coloca el cinturón sobre la piel limpia y seca del abdomen mientras estás sentado o recostado con un pie elevado.",
      "Sube la intensidad poco a poco hasta sentir una contracción firme y cómoda, nunca dolorosa.",
      "Respira con calma durante 15–20 minutos y retira el cinturón al finalizar el programa."
    ],
    "mistake": "No lo apliques sobre piel irritada/herida ni subas la potencia hasta provocar espasmos bruscos.",
    "prescriptionUnit": "En reposo",
    "videoUrl": null,
    "isEms": true,
    "note": {
      "tone": "em",
      "title": "SIEMPRE EN REPOSO",
      "text": "Úsalo sentado cómodo o tumbado con las piernas en alto tras la rutina (o en otro momento tranquilo del día). Nunca lo uses haciendo ejercicios con pesas ni sobre piel irritada."
    }
  }
}
