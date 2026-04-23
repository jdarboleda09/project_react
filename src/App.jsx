import "./App.css";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Content from "./components/Content";

function App() {
  return (
    <>
      <Header 
        navlist={["Inicio" , "Servicios" , "Nosotros" , "Contactanos"]}
      />
      <Content />
      <Footer
        titulo="Moventi"
        redes={[
          { nombre: "Instagram", link: "#" },
          { nombre: "Facebook", link: "#" },
        ]}
        servicios={["Inicio", "Servicios", "Contactanos"]}
      />
    </>
  );
}

export default App;
