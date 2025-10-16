function numberTable() {
  const tableNode = document.createElement("table");
  tableNode.style.textAlign = "center";

  for (let i = 1; i <= 12; i++) {
    const cellNode = document.createElement("td");
    cellNode.textContent = i;
    cellNode.style.border="1px solid black";

    if (i % 4 == 0) {
      cellNode.style.backgroundColor = "blue";
    }

    const rowNode = document.createElement("tr");
    rowNode.appendChild(cellNode);
    tableNode.appendChild(rowNode);
  }

  const divNode = document.getElementById("output");
  divNode.appendChild(tableNode);
  tableNode.style.border="1px solid black";
}
numberTable();