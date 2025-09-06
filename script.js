const form = document.getElementById('myForm');
const resultDiv = document.getElementById('result');

function getNumbers() {
  const value_one = Number(form.elements['value_one'].value);
  const value_two = Number(form.elements['value_two'].value);
  return { value_one, value_two };
}

function addition() {
  const { value_one, value_two } = getNumbers();
  const res = value_one + value_two;
  resultDiv.textContent = `Сложение: ${res}`;
}

function subtraction() {
  const { value_one, value_two } = getNumbers();
  const res = value_one - value_two;
  resultDiv.textContent = `Вычитание: ${res}`;
}

function multiplication() {
  const { value_one, value_two } = getNumbers();
  const res = value_one * value_two;
  resultDiv.textContent = `Умножение: ${res}`;
}

function division() {
  const { value_one, value_two } = getNumbers();
  const res = value_two !== 0 ? value_one / value_two : 'Ошибка: деление на ноль';
  resultDiv.textContent = `Деление: ${res}`;
}

document.getElementById('add').addEventListener('click', addition);
document.getElementById('subtract').addEventListener('click', subtraction);
document.getElementById('multiply').addEventListener('click', multiplication);
document.getElementById('divide').addEventListener('click', division);
