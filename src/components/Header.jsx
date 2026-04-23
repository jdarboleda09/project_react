function Header({ navlist }) {
  return (
    <header style={styles.header}>
      <div style={styles.container}>
        <h2 style={styles.logo}>Moventi</h2>

        <nav>
          <ul
            style={{
              display: "flex",
              gap: "20px",
              listStyle: "none",
              margin: 0,
              padding: 0
            }}
          >
            {navlist.map((nav, index) => (
              <li key={index}>
                <a href="#" style={{ textDecoration: "none", color: "white" }}>
                  {nav}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}

const styles = {
  header: {
    backgroundColor: "#111827",
    padding: "15px 20px",
    color: "#fff",
    position: "sticky",
    top: 0,
    zIndex: 1000,
  },
  container: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    maxWidth: "1200px",
    margin: "0 auto",
  },
  logo: {
    margin: 0,
    color: "#22c55e", // verde tipo Moventi 🌱
    fontWeight: "bold",
  },
  link: {
    color: "#d1d5db",
    textDecoration: "none",
    fontSize: "15px",
  },
};

export default Header;
