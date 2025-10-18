document.getElementById('studentForm').addEventListener('submit', function(e) {
  e.preventDefault();

  const name = document.getElementById('name').value;
  const age = document.getElementById('age').value;
  const gender = document.querySelector('input[name="gender"]:checked').value;
  const course = document.getElementById('course').value;
  const email = document.getElementById('email').value;

  const table = document.getElementById('studentTable').getElementsByTagName('tbody')[0];
  const newRow = table.insertRow();

  newRow.innerHTML = `
    <td>${name}</td>
    <td>${age}</td>
    <td>${gender}</td>
    <td>${course}</td>
    <td>${email}</td>
    <td><button class="delete-btn">Delete</button></td>
  `;

  // Reset the form
  document.getElementById('studentForm').reset();

  // Delete button functionality
  newRow.querySelector('.delete-btn').addEventListener('click', function() {
    table.deleteRow(newRow.rowIndex - 1);
  });
});
