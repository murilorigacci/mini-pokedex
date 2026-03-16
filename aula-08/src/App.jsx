import Card from "./componets/Card";
function App() {
  const pokemons = [
    {
      id: 1,
      nome: "Lucario",
      tipo: "Lutador",
      imagem: "../public/lucario.png",
    },
    {
      id: 2,
      nome: "Greninja",
      tipo: "Água",
      imagem: "../public/greninja.png",
    },
    {
      id: 3,
      nome: "Zeraora",
      tipo: "Lutador e Elétrico",
      imagem: "../public/zeraora.png",
    },
  ];

  return (
    <>
      {pokemons.map((pokemon) => (
        <Card
          key={pokemon.id}
          nome={pokemon.nome}
          tipo={pokemon.tipo}
          imagem={pokemon.imagem}
        />
      ))}
    </>
  );
}

export default App;
