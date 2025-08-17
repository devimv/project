let b = document.getElementById('b');

for (let i = 0; i < 8; i++) 
{
  let row = b.insertRow(i);
for (let j = 0; j < 8; j++) 
{
  let col = row.insertCell(j);
  col.classList.add('col');

    if ((i + j) % 2 == 0) 
    {
    col.classList.add('light');
    } 
    else 
    {
    col.classList.add('dark');
    }
}
}

