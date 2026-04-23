import { useState } from "react";

function Content({ bienvenido }) {
  const [descripcion1, setDescripcion1] = useState("");
  const [cambio1, setCambio1] = useState(false);
  const [descripcion2, setDescripcion2] = useState("");
  const [cambio2, setCambio2] = useState(false);
  const [descripcion3, setDescripcion3] = useState("");
  const [cambio3, setCambio3] = useState(false);
  function mensaje1() {
    setDescripcion1("Control total de repuestos y vehículos en un solo lugar.");
  }
  function mensaje2() {
    setDescripcion2("Recibe notificaciones sobre mantenimientos y cambios importantes.");
  }
  function mensaje3() {
    setDescripcion3("Analiza datos clave para mejorar la gestión de tu negocio.");
  }
  return (
    <main style={styles.main}>
      {/* HERO */}

      <section style={styles.hero}>
        <h1 style={styles.title}>Bienvenido a Moventi</h1>
        <p style={styles.subtitle}>
          Gestiona tu inventario vehicular de forma inteligente y recibe alertas
          en tiempo real.
        </p>
        <button style={styles.button}>Empezar ahora</button>
      </section>

      {/* FEATURES */}
      <section style={styles.features}>
        <div style={styles.card}>
          <h3>📦 Inventario</h3>
          <p>{cambio1 === true ? descripcion1 : ""}</p>
          <button
            style={styles.button}
            onClick={() => {
              setCambio1(!cambio1);
              mensaje1();
            }}
          >
            {cambio1 === true ? "Ver menos" : "Ver mas"}
          </button>
        </div>

        <div style={styles.card}>
          <h3>🔔 Alertas</h3>
          <p>
            {cambio2 === true ? descripcion2 : ""}
          </p>
          <button
            style={styles.button}
            onClick={() => {
              setCambio2(!cambio2);
              mensaje2();
            }}
          >
            {cambio2 === true ? "Ver menos" : "Ver mas"}
          </button>
        </div>

        <div style={styles.card}>
          <h3>📊 Reportes</h3>
          <p>{cambio3 === true ? descripcion3 : ""}</p>
          <button
            style={styles.button}
            onClick={() => {
              setCambio3(!cambio3);
              mensaje3();
            }}
          >
            {cambio3 === true ? "Ver menos" : "Ver mas"}
          </button>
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
    flex: 1,
  },
  hero: {
    textAlign: "center",
    padding: "60px 20px",
    background: "linear-gradient(135deg, #22c55e, #16a34a)",
    color: "#fff",
    borderRadius: "10px",
    height: "70vh"
  },
  title: {
    fontSize: "32px",
    marginBottom: "10px",
  },
  subtitle: {
    fontSize: "18px",
    marginBottom: "20px",
  },
  button: {
    padding: "10px 20px",
    backgroundColor: "#111827",
    color: "#fff",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
    margin: "10px",
  },
  features: {
    display: "flex",
    gap: "20px",
    marginTop: "40px",
    flexWrap: "wrap",
    justifyContent: "center",
  },
  card: {
    backgroundColor: "#f3f4f6",
    padding: "20px",
    borderRadius: "10px",
    width: "250px",
    textAlign: "center",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
  },
  cta: {
    marginTop: "50px",
    textAlign: "center",
    padding: "40px 20px",
    backgroundColor: "#111827",
    color: "#fff",
    borderRadius: "10px",
  },
};

export default Content;
