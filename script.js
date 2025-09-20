document.getElementById('freteForm').addEventListener('submit', function (e) {
  e.preventDefault();

  const peso = parseFloat(document.getElementById('peso').value);
  const distancia = parseFloat(document.getElementById('distancia').value);
  const tipoEntrega = document.getElementById('tipoEntrega').value;

  // Lógica de cálculo de frete
  const precoPorKm = 0.5; // R$ por km
  const precoPorKg = 2.0; // R$ por kg
  let prazo = 5; // dias úteis padrão

  let valor = (distancia * precoPorKm) + (peso * precoPorKg);

  if (tipoEntrega === 'expressa') {
    valor *= 1.5; // 50% mais caro
    prazo = 2;
  }

  // Exibe o resultado
  const resultado = document.getElementById('resultado');
  resultado.innerHTML = `
    <p>Valor do frete: <strong>R$ ${valor.toFixed(2)}</strong></p>
    <p>Prazo estimado: <strong>${prazo} dias úteis</strong></p>
  `;
  resultado.style.display = 'block';
});
