function Content() {
  return (
    <main style={styles.main}>
      
      {/* HERO */}
      <section style={styles.hero}>
        <h1 style={styles.title}>Bienvenido a Moventi</h1>
        <p style={styles.subtitle}>
          Gestiona tu inventario vehicular de forma inteligente y recibe alertas en tiempo real.
        </p>
        <button style={styles.button}>Empezar ahora</button>
      </section>

      {/* FEATURES */}
      <section style={styles.features}>
        <div style={styles.card}>
          <h3>📦 Inventario</h3>
          <p>Control total de repuestos y vehículos en un solo lugar.</p>
        </div>

        <div style={styles.card}>
          <h3>🔔 Alertas</h3>
          <p>Recibe notificaciones sobre mantenimientos y cambios importantes.</p>
        </div>

        <div style={styles.card}>
          <h3>📊 Reportes</h3>
          <p>Analiza datos clave para mejorar la gestión de tu negocio.</p>
        </div>
      </section>

      {/* CALL TO ACTION */}
      <section style={styles.cta}>
        <h2>Optimiza tu negocio hoy</h2>
        <p>Empieza a usar Moventi y lleva el control total de tu operación.</p>
        <button style={styles.button}>Crear cuenta</button>
      </section>

    </main>
  );
}

const styles = {
  main: {
    padding: "20px",
    flex: 1
  },
  hero: {
    textAlign: "center",
    padding: "60px 20px",
    background: "linear-gradient(135deg, #22c55e, #16a34a)",
    color: "#fff",
    borderRadius: "10px"
  },
  title: {
    fontSize: "32px",
    marginBottom: "10px"
  },
  subtitle: {
    fontSize: "18px",
    marginBottom: "20px"
  },
  button: {
    padding: "10px 20px",
    backgroundColor: "#111827",
    color: "#fff",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer"
  },
  features: {
    display: "flex",
    gap: "20px",
    marginTop: "40px",
    flexWrap: "wrap",
    justifyContent: "center"
  },
  card: {
    backgroundColor: "#f3f4f6",
    padding: "20px",
    borderRadius: "10px",
    width: "250px",
    textAlign: "center",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)"
  },
  cta: {
    marginTop: "50px",
    textAlign: "center",
    padding: "40px 20px",
    backgroundColor: "#111827",
    color: "#fff",
    borderRadius: "10px"
  }
};

export default Content;