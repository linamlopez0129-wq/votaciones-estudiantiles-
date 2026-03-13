import { useState } from "react";
import Boton from "./Componentes/Boton";
import "./App.css";
import logo from "./imagenes/logo.jpg";
import muñequito from "./imagenes/muñequito.jpg";
import voto from "./imagenes/voto.jpg";

function App() {
  const [usuario, setUsuario] = useState("");
  const [ingresado, setIngresado] = useState(false);
  const [mostrarResultados, setMostrarResultados] = useState(false);
  const [mostrarLoginAdmin, setMostrarLoginAdmin] = useState(false);
  const [claveAdmin, setClaveAdmin] = useState("");
  const [ganador, setGanador] = useState("");
  const [mensaje, setMensaje] = useState("");
  const [mostrarCandidatos, setMostrarCandidatos] = useState(true);
  const [mostrarVolverInicio, setMostrarVolverInicio] = useState(false);

  const [mostrarFormulario, setMostrarFormulario] = useState(false);
  const [nuevoNombre, setNuevoNombre] = useState("");
  const [nuevoLema, setNuevoLema] = useState("");
  const [nuevaImagen, setNuevaImagen] = useState(null);

  const candidatosIniciales = [
    { id: 1, nombre: "Candidato 1", votos: 0, lema: "Hoy por ti, mañana por mí" },
    { id: 2, nombre: "Candidato 2", votos: 0, lema: "¡Participa con alegría!" },
    { id: 4, nombre: "Voto en blanco", votos: 0, imagen: voto, lema: "Voto en blanco" },
  ];

  const [candidatos, setCandidatos] = useState([...candidatosIniciales]);

  // Función que se llama al presionar Enter o al botón
  const handleIngresar = () => {
    if (usuario.trim() !== "") setIngresado(true);
  };

  const ingresar = () => {
    handleIngresar(); // solo por compatibilidad si tienes otro botón
  };

  const manejarVoto = (id) => {
    setCandidatos((prev) =>
      prev.map((c) => (c.id === id ? { ...c, votos: c.votos + 1 } : c))
    );
    setMostrarCandidatos(false);
    setMensaje("✅ Tu voto fue registrado, gracias por participar 💕");
    setTimeout(() => {
      setMensaje("");
      setMostrarCandidatos(true);
    }, 3000);
  };

  const cambiarImagen = (id) => {
    const input = document.createElement("input");
    input.type = "file";
    input.accept = "image/*";
    input.addEventListener("change", (e) => {
      const archivo = e.target.files[0];
      if (archivo) {
        const urlImagen = URL.createObjectURL(archivo);
        setCandidatos((prev) =>
          prev.map((c) => (c.id === id ? { ...c, imagen: urlImagen } : c))
        );
      }
    });
    document.body.appendChild(input);
    input.click();
    input.remove();
  };

  const cambiarLema = (id) => {
    const nuevoLema = prompt("Escribe el nuevo lema:");
    if (nuevoLema && nuevoLema.trim() !== "") {
      setCandidatos((prev) =>
        prev.map((c) =>
          c.id === id ? { ...c, lema: nuevoLema } : c
        )
      );
    }
  };

  const toggleFormulario = () => setMostrarFormulario(!mostrarFormulario);

  const agregarCandidato = () => {
    if (nuevoNombre.trim() === "") {
      alert("Por favor ingresa un nombre");
      return;
    }

    const nuevo = {
      id: candidatos.length + 1,
      nombre: nuevoNombre,
      votos: 0,
      imagen: nuevaImagen,
      lema: nuevoLema || "Sin lema",
    };

    setCandidatos((prev) => [...prev, nuevo]);
    setNuevoNombre("");
    setNuevoLema("");
    setNuevaImagen(null);
    setMostrarFormulario(false);
  };

  const reiniciarTodo = () => {
    setCandidatos([...candidatosIniciales]);
    setMostrarResultados(false);
    setGanador("");
    setMostrarVolverInicio(true);
  };

  const revisarVotos = () => setMostrarLoginAdmin(true);

  const verificarClave = () => {
   if (claveAdmin.trim() === "1942") {
  mostrarGanador();
  setMostrarResultados(true);
  setMostrarLoginAdmin(false);
} };

  const mostrarGanador = () => {
    const maxVotos = Math.max(...candidatos.map((c) => c.votos));
    const ganadorCandidato = candidatos.find((c) => c.votos === maxVotos);
    setGanador(ganadorCandidato ? ganadorCandidato.nombre : "Nadie");
  };

  const volverAlInicio = () => {
    setUsuario("");
    setIngresado(false);
    setMostrarResultados(false);
    setMostrarLoginAdmin(false);
    setGanador("");
    setMostrarVolverInicio(false);
  };

  const volverAVotacion = () => setMostrarResultados(false);

  return (
    <div className="contenedor-principal">
      {!ingresado && (
        <div className="pantalla-inicial">
          <img src={logo} alt="votaciones estudiantiles" className="logo" />
          <h1 className="titulo">🩷 Bienvenido al Sistema de Votación Escolar LYZ 🩷</h1>
          <p>Por favor ingresa el nombre de tu institución para continuar:</p>
          <input
            type="text"
            className="input-nombre"
            placeholder="Tu institución..."
            value={usuario}
            onChange={(e) => setUsuario(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") handleIngresar();
            }}
          />
          <button className="boton-ingresar" onClick={handleIngresar}>
            Ingresar
          </button>
        </div>
      )}

      {ingresado && !mostrarResultados && (
        <div>
          <h2 className="saludo">Hola {usuario} 💫 ¡Elige tu voto!</h2>

          {mensaje && (
            <div className="mensaje-con-muñequito">
              <p className="mensaje-voto">{mensaje}</p>
              <img src={muñequito} alt="muñequito" className="muñequito" />
            </div>
          )}

          {mostrarCandidatos && (
            <div className="candidatos">
              {candidatos.map((candidato) => (
                <div key={candidato.id} className="candidato-card">
                  <img
                    src={candidato.imagen}
                    alt={candidato.nombre}
                    className="imagen-candidato"
                    onClick={() => cambiarImagen(candidato.id)}
                  />
                  <h3>{candidato.nombre}</h3>
                  <p
                    className="lema-candidato"
                    onClick={() => cambiarLema(candidato.id)}
                  >
                    "{candidato.lema}"
                  </p>
                  <button className="votar" onClick={() => manejarVoto(candidato.id)}>
                    Votar
                  </button>
                </div>
              ))}
            </div>
          )}

          <div className="botones-finales">
            {!mensaje && (
              <>
                <Boton texto="Revisar Votos 📊" manejarClick={revisarVotos} />
                {mostrarVolverInicio && (
                  <Boton texto="🏠 Volver al Inicio" manejarClick={volverAlInicio} />
                )}
              </>
            )}
          </div>

          {mostrarLoginAdmin && (
            <div className="ventana-clave">
              <h3>🔐 Ingreso administrador</h3>
             <input
                  type="password"
                  placeholder="Contraseña..."
                  value={claveAdmin}
                  onChange={(e) => setClaveAdmin(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      verificarClave(); // aquí se llama la misma función que hace el botón
                    }
                  }}
                />
              <Boton texto="Ver resultados" manejarClick={verificarClave} />
              <Boton texto="Cancelar" manejarClick={() => setMostrarLoginAdmin(false)} />
            </div>
          )}
        </div>
      )}

      {mostrarResultados && (
        <div className="resultados">
          <h2>Resultados Finales 💕</h2>
          {candidatos.map((c) => (
            <p key={c.id}>
              {c.nombre}: {c.votos} votos
            </p>
          ))}
          <div className="resultado-final">
            <h2>
              🏆 El personer@ es <span>{ganador}</span> 🎉
            </h2>
            <p>💖 Gracias por participar en las elecciones estudiantiles LYZ 💖</p>
          </div>

          <button className="boton-imprimir" onClick={() => window.print()}>
            🖨️ Imprimir Resultados
          </button>

          {mostrarFormulario && (
            <div className="formulario-candidato">
              <input
                type="text"
                placeholder="Nombre del candidato"
                value={nuevoNombre}
                onChange={(e) => setNuevoNombre(e.target.value)}
              />
              <input
                type="text"
                placeholder="Lema del candidato"
                value={nuevoLema}
                onChange={(e) => setNuevoLema(e.target.value)}
              />
              <input
                type="file"
                accept="image/*"
                onChange={(e) => {
                  const archivo = e.target.files[0];
                  if (archivo) setNuevaImagen(URL.createObjectURL(archivo));
                }}
              />
              <button className="boton-agregar" onClick={agregarCandidato}>
                ➕ Agregar Candidato
              </button>
              <button className="boton-cancelar" onClick={() => setMostrarFormulario(false)}>
                ❌ Cancelar
              </button>
            </div>
          )}

          <div className="botones-resultados">
            <Boton texto="🔁 Reiniciar Todo" manejarClick={reiniciarTodo} />
            <Boton texto="👀 Ver Candidatos" manejarClick={volverAVotacion} />
            <Boton texto="Agregar Candidato ➕" manejarClick={toggleFormulario} />
          </div>
        </div>
      )}
    </div>
  );
}

export default App;