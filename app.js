document.getElementById('calcForm').addEventListener('submit', function(event) {
  event.preventDefault();

  const num1 = parseFloat(document.getElementById('num1').value);
  const num2 = parseFloat(document.getElementById('num2').value);

  const result = num1 * num2;

  document.getElementById('result').textContent = `Resultado: ${result}`;

  Swal.fire({
    icon: 'success',
    title: 'Cálculo realizado com sucesso!',
    showConfirmButton: false,
    timer: 2000
  });
});
