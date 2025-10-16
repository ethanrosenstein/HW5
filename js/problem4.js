const words = [{
    term: "Procrastination",
    definition: "Avoidance of doing a task that needs to be accomplished"
  }, {
    term: "Tautology",
    definition: "logical argument constructed in such a way that it is logically irrefutable"
  }, {
    term: "Oxymoron",
    definition: "figure of speech that juxtaposes elements that appear to be contradictory"
}];

function displayTerms() {
  const dlNode = document.createElement("dl");

  for (let i=0; i < words.length; i++) {
    const termNode = document.createElement("dt");
    termNode.style.fontWeight = "bold";
    termNode.textContent = words[i].term;
    
    const descNode = document.createElement("dd");
    descNode.textContent = words[i].definition;
    dlNode.appendChild(termNode);
    dlNode.appendChild(descNode);
  }

  const divNode = document.getElementById("content");
  divNode.appendChild(dlNode);
}
displayTerms();
