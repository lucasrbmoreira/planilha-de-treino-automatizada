// Config
const API_URL = 'http://localhost:3000/generate-plan';

// Elements
const form = document.getElementById('treinoForm');
const loading = document.getElementById('loading');
const resultado = document.getElementById('resultado');
const erro = document.getElementById('erro');
const planilhaDiv = document.getElementById('planilha');
const nomeResultado = document.getElementById('nomeResultado');
const exportBtn = document.getElementById('exportCSV');
const geradoEm = document.getElementById('geradoEm');
let currentData = null;

// Submit form
form.addEventListener('submit', async (e) => {
  e.preventDefault();
  
  // Show loading
  loading.classList.remove('hidden');
  resultado.classList.add('hidden');
  erro.classList.add('hidden');
  
  const data = {
    nome: document.getElementById('nome').value,
    idade: parseInt(document.getElementById('idade').value),
    objetivo: document.getElementById('objetivo').value,
    nivel: document.getElementById('nivel').value,
    diasSemana: parseInt(document.getElementById('diasSemana').value)
  };
  
  try {
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    
    if (!response.ok) {
      throw new Error(await response.text());
    }
    
    currentData = await response.json();
    
    // Display
    nomeResultado.textContent = `Planilha para ${currentData.nome}`;
    geradoEm.textContent = currentData.geradoEm;
    
    // Render table
    renderPlanilha(currentData.planilha);
    
    resultado.classList.remove('hidden');
    
  } catch (err) {
    erro.textContent = `Erro: ${err.message}. Verifique se backend roda em localhost:3000`;
    erro.classList.remove('hidden');
  } finally {
    loading.classList.add('hidden');
  }
});

// Render table
function renderPlanilha(planilha) {
  let html = `
    <table>
      <thead>
        <tr>
          <th>Dia</th>
          <th>Grupo Muscular</th>
          <th>Exercícios (Séries x Reps)</th>
          <th>Recomendação</th>
        </tr>
      </thead>
      <tbody>`;
  
  planilha.forEach((dia) => {
    html += `
      <tr>
        <td><strong>${dia.dia}</strong></td>
        <td>${dia.grupo}</td>
        <td><ul>${dia.exercicios.map(ex => `<li>${ex}</li>`).join('')}</ul></td>
        <td>${dia.recomendacao || ''}</td>
      </tr>`;
  });
  
  html += `</tbody></table>`;
  planilhaDiv.innerHTML = html;
}

// Export CSV
exportBtn.addEventListener('click', () => {
  if (!currentData) return;
  
  let csv = 'Dia,Grupo,Exercicios,Recomendacao\\n';
  currentData.planilha.forEach((dia) => {
    const exercicios = dia.exercicios.join(' | ');
    csv += `${dia.dia},${dia.grupo},${exercicios},"${dia.recomendacao || ''}"\\n`;
  });
  
  const blob = new Blob([csv], { type: 'text/csv' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `planilha-treino-${currentData.nome.toLowerCase().replace(/ /g, '-')}.csv`;
  a.click();
  URL.revokeObjectURL(url);
});
