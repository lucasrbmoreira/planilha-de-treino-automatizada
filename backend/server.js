const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.json({ message: 'API Planilha Treinos Academia - POST /generate-plan' });
});

app.post('/generate-plan', (req, res) => {
  const { nome, idade, objetivo, nivel, diasSemana } = req.body;

  if (!nome || !idade || !objetivo || !nivel || !diasSemana) {
    return res.status(400).json({ error: 'Todos campos obrigatórios' });
  }

  // Lógica simples para gerar planilha treino (JSON array por dia)
  const planos = {
    hipertrofia: {
      iniciante: [
        { dia: 'Seg', grupo: 'Peito/Tríceps', exercicios: ['Supino 3x10-12', 'Crucifixo 3x12', 'Tríceps pulley 3x12'] },
        { dia: 'Ter', grupo: 'Costas/Bíceps', exercicios: ['Puxada frente 3x10', 'Remada 3x12', 'Rosca direta 3x12'] },
        { dia: 'Qui', grupo: 'Pernas', exercicios: ['Agachamento 3x10', 'Leg press 3x12', 'Panturrilha 3x15'] },
        { dia: 'Sex', grupo: 'Ombros/Abdômen', exercicios: ['Elevação lateral 3x12', 'Desenvolvimento 3x10', 'Prancha 3x30s'] }
      ],
      intermediario: [
        { dia: 'Seg', grupo: 'Peito/Tríceps', exercicios: ['Supino inclinado 4x8-10', 'Crucifixo 4x10', 'Tríceps testa 4x10', 'Supino declinado 3x12'] },
        // ... mais dias para 4 dias, expandir similar
        { dia: 'Ter', grupo: 'Costas/Bíceps', exercicios: ['Barra fixa 4x8', 'Remada curvada 4x10', 'Rosca martelo 4x12'] },
        { dia: 'Qui', grupo: 'Pernas', exercicios: ['Agachamento livre 4x8', 'Stiff 4x10', 'Leg curl 4x12', 'Panturrilha 4x15'] },
        { dia: 'Sex', grupo: 'Ombros/Abdômen', exercicios: ['Desenvolvimento militar 4x8', 'Elevação frontal 4x12', 'Abdominais 4x20'] }
      ],
      avancado: [
        // Lógica similar, mais volume/intensidade
        { dia: 'Seg', grupo: 'Peito/Tríceps', exercicios: ['Supino pesado 5x5', 'Crucifixo 4x12', 'Tríceps french 4x10', 'Flexões 3x falha'] },
        { dia: 'Ter', grupo: 'Costas/Bíceps', exercicios: ['Deadlift 4x6', 'Puxada 4x10', 'Rosca concentrada 4x12'] },
        { dia: 'Qui', grupo: 'Pernas', exercicios: ['Agachamento 5x5', 'Hack squat 4x10', 'Extensora 4x15'] },
        { dia: 'Sex', grupo: 'Ombros/Abdômen', exercicios: ['Ombro Arnold 4x10', 'Face pull 4x15', 'Dragon flag 4x8'] }
      ]
    },
    'perda peso': {
      iniciante: [
        { dia: 'Seg', grupo: 'Full body + Cardio', exercicios: ['Circuito 3x: Agachamento 15, Flexão 10, Prancha 30s', 'Esteira 20min moderado'] },
        { dia: 'Ter', grupo: 'Core + Cardio', exercicios: ['Abdominal crunch 3x20', 'Bicicleta russa 3x15', 'Pular corda 15min'] },
        { dia: 'Qui', grupo: 'Full body', exercicios: ['Lunges 3x12 perna', 'Remada invertida 3x15', 'Burpees 3x10'] },
        { dia: 'Sex', grupo: 'Cardio HIIT', exercicios: ['HIIT: 30s sprint/30s walk x10', 'Mountain climbers 3x20'] }
      ],
      intermediario: [
        { dia: 'Seg', grupo: 'Full body + Cardio', exercicios: ['Circuito 4x: Deadlift romeno 12, Pushups 15, Plank 45s', 'Corrida 25min'] },
        { dia: 'Ter', grupo: 'Core + Cardio', exercicios: ['Russian twist 4x20', 'Leg raises 4x15', 'Rowing machine 20min'] },
        { dia: 'Qui', grupo: 'Full body', exercicios: ['Step-ups 4x12, Pull-ups assist 4x10, Squat jumps 4x10'] },
        { dia: 'Sex', grupo: 'HIIT', exercicios: ['Tabata 8 rondas: Squat + Pushup', 'Battle ropes 20min'] }
      ],
      avancado: [
        { dia: 'Seg', grupo: 'Full body HIIT', exercicios: ['EMOM 20min: 10 burpees, 15 kettlebell swings'] },
        { dia: 'Ter', grupo: 'Core', exercicios: ['Dragon flag 4x8', 'Hanging leg raise 4x15', 'Cycling 30min'] },
        { dia: 'Qui', grupo: 'Metcon', exercicios: ['Crossfit AMRAP 20min: 10 thrusters, 20 box jumps'] },
        { dia: 'Sex', grupo: 'Cardio extremo', exercicios: ['Sprints 10x200m', 'Assault bike 30min max cal'] }
      ]
    },
    resistencia: {
      iniciante: [
        { dia: 'Seg', grupo: 'Superior', exercicios: ['Flexões 4x15', 'Remada 4x15', 'Ombro lateral 4x15'] },
        { dia: 'Ter', grupo: 'Inferior', exercicios: ['Agachamento 4x15', 'Lunges 4x15 perna', 'Panturrilha 4x20'] },
        { dia: 'Qui', grupo: 'Full body', exercicios: ['Circuito 4x15 reps cada: Pushup, Squat, Row'] },
        { dia: 'Sex', grupo: 'Core', exercicios: ['Plank 4x45s', 'Abdominal 4x25', 'Superman 4x20'] }
      ],
      intermediario: [
        { dia: 'Seg', grupo: 'Push', exercicios: ['Supino 4x15-20', 'Desenvolvimento 4x15', 'Triceps 4x20'] },
        { dia: 'Ter', grupo: 'Pull', exercicios: ['Puxada 4x15', 'Remada 4x15', 'Bíceps 4x20'] },
        { dia: 'Qui', grupo: 'Legs', exercicios: ['Leg press 4x20', 'Extensora 4x20', 'Flexora 4x20'] },
        { dia: 'Sex', grupo: 'Full + Core', exercicios: ['Supersets 4x: Squat+pushup 20 reps', 'Plank 4x60s'] }
      ],
      avancado: [
        { dia: 'Seg', grupo: 'Push alta rep', exercicios: ['Supino 5x25', 'Dips 5x20', 'Pike pushups 5x20'] },
        { dia: 'Ter', grupo: 'Pull', exercicios: ['Pull-ups 5x max', 'Face pull 5x25', 'Shrugs 5x30'] },
        { dia: 'Qui', grupo: 'Legs endurance', exercicios: ['Wall sit 5x max', 'Calf raises 5x30', 'Jump squats 5x25'] },
        { dia: 'Sex', grupo: 'Core + metabolic', exercicios: ['L-sit 5x max', 'V-ups 5x25', 'Bear crawl 5x30m'] }
      ]
    }
  };

  // Pega plano base e adapta para diasSemana
  const basePlan = planos[objetivo]?.[nivel] || planos.hipertrofia.iniciante;
  const planilha = basePlan.slice(0, diasSemana).map((dia, index) => ({
    ...dia,
    semana: 1,
    recomendacao: `Olá ${nome}! Treino ${idade}+ anos, ${nivel}. Descanse 60-90s entre séries.`
  }));

  res.json({
    nome,
    planilha,
    totalDias: diasSemana,
    geradoEm: new Date().toLocaleString('pt-BR')
  });
});

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
