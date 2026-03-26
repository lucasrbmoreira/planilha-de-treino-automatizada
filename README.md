# Planilha de Treinamentos de Academia - Sistema Automatizado com IA 🚀💪

## 1 — Abertura
Imagine que você entra em uma nova academia e recebe seu acesso ao aplicativo de aluno para que você acesse sua planilha de treino. Ok? Mas, para que você tenha que ter o seu treino, você tem que solicitar que o instrutor monte inteiramente o seu plano de treinamento... Isso pode ser demorado e ele pode até mesmo esquecer, não é? 

**Problema identificado**: Processos manuais lentos para gerar planilhas personalizadas.

**Solução**: Criei um sistema impulsionado por IA onde o aluno coloca os seus dados e objetivos e ele irá te entregar um **plano de treino completo para a semana**, rápido e automatizado!

## 2 — Desenvolvimento
Para desenvolver esse projeto, eu criei um breve formulário para o usuário, onde ele preenche os seguintes campos: **nome, idade, objetivo, nível e a quantidade de dias que ele treina na semana**. 

Após ele preencher esses dados, os mesmos serão processados pelo **back-end** e será enviado para a **IA (Gemini)**, um prompt para que ela retorne uma **RESPOSTA PERSONALIZADA COM BASE NOS DADOS ENVIADOS**.

**Tech Stack**:
- Frontend: HTML/CSS/JS vanilla (form + tabela responsiva + CSV export)
- Backend: Node.js/Express API
- IA: Google Gemini API (personalização avançada)

## 3 — Demonstração
Como foi dito no segundo ponto, o usuário irá colocar seu **nome, idade, objetivo, nível e quantidade de dias da semana** que irá treinar. Então, ele preenche e uma **tela de carregamento** aparece, com uma mensagem dizendo **"Gerando planilha de treino"**. 

Após o carregamento, o usuário tem acesso ao seu **sistema de treinamento de maneira rápida e automatizada**, com opção de **download para salvar** (CSV).

**[Screenshot/Video demo aqui no GitHub]**

## 4 — Encerramento
Por fim, o problema identificado foi: **A dificuldade dos alunos de academia em ter o acesso rápido e prático aos seus planos de treinamento**, isso porque em grande maioria, esse processo é feito de maneira **manual e lenta**, pois o instrutor precisaria ler as informações, características e objetivos daquele aluno. 

Esse sistema **facilitaria todo esse processo**, mas é óbvio que **não irá substituir de maneira alguma o papel do professor/instrutor** daquela academia. É uma forma de **auxiliar a otimização de tempo e tarefas repetitivas**. Sendo assim, o professor teria o papel de **observar o plano de treino e acompanhar se o aluno está executando de maneira correta**. Portanto, o trabalho daquele professor seria facilitado e **o aluno não ficaria impaciente com a demora do processo de criação de sua planilha de treinamento**.

## 🚀 Como Usar
1. **Backend**: `cd backend && npm install && node server.js` (localhost:3000)
2. **Frontend**: Abra `frontend/index.html` no browser.
3. Preencha form → **Gerar Planilha** → Tabela + CSV download!

## 📁 Estrutura do Projeto
```
.
├── backend/          # API + Gemini integration
│   ├── package.json
│   └── server.js
├── frontend/         # UI/UX
│   ├── index.html
│   ├── style.css
│   └── script.js
├── README.md
└── TODO.md
```

## 🔧 Requisitos
- Node.js 18+
- Chave API Gemini (adicione em server.js: process.env.GEMINI_KEY)
- GitHub para deploy

## AGRADECIMENTOS 🎉
Quero agradecer a **toda equipe da GERAÇÃO TECH 3.0** pelo excelente trabalho durante toda essa jornada. Foi um prazer fazer parte desse programa. Agradeço também pela atenção com o meu projeto. **Espero que tenham compreendido!**

Acessem o meu repositório do projeto: [INSIRA LINK DO GITHUB AQUI]

Feito com ❤️ por João Lucas + BLACKBOXAI.
