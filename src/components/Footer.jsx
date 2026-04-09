function Footer() {
  return (
    <footer style={styles.footer}>
      <div style={styles.container}>
        
        <div>
          <h4 style={styles.title}>Mi Empresa</h4>
          <p style={styles.text}>Soluciones digitales</p>
        </div>

        <div>
          <h4 style={styles.title}>Enlaces</h4>
          <ul style={styles.list}>
            <li><a href="#" style={styles.link}>Inicio</a></li>
            <li><a href="#" style={styles.link}>Servicios</a></li>
            <li><a href="#" style={styles.link}>Contacto</a></li>
          </ul>
        </div>

        <div>
          <h4 style={styles.title}>Contacto</h4>
          <p style={styles.text}>+57 300 000 0000</p>
        </div>

      </div>

      <div style={styles.bottom}>
        <p style={styles.copy}>© 2026 Todos los derechos reservados</p>
      </div>
    </footer>
  );
}

const styles = {
  footer: {
    backgroundColor: "#1f2937",
    color: "#fff",
    padding: "15px 20px 5px" // 🔥 menos espacio
  },
  container: {
    display: "flex",
    justifyContent: "space-between",
    flexWrap: "wrap",
    fontSize: "14px"
  },
  title: {
    margin: "0 0 5px 0",
    fontSize: "14px"
  },
  text: {
    margin: "0",
    fontSize: "13px",
    color: "#9ca3af"
  },
  list: {
    listStyle: "none",
    padding: 0,
    margin: 0
  },
  link: {
    color: "#9ca3af",
    textDecoration: "none",
    fontSize: "13px",
    display: "block"
  },
  bottom: {
    textAlign: "center",
    marginTop: "5px",
    borderTop: "1px solid #374151",
    paddingTop: "5px"
  },
  copy: {
    margin: 0,
    fontSize: "12px",
    color: "#9ca3af"
  }
};

export default Footer;