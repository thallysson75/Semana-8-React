function Lista({ itens }) {
  return (
    <ul>
      {/* Os textos não se repetem, então servem como key */}
      {itens.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  )
}

export default Lista
