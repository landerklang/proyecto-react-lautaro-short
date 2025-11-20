import { useEffect, useState } from "react";
import avatar from "../assets/default/avatar.png";
// ¡IMPORTANTE! Asegúrate de que esta ruta sea correcta para tu nuevo archivo CSS
import "/Users/short/tlp ll/Proyecto-ALP/proyecto-bararack-graphic-design-main/proyecto-bararack-graphic-design-main/modelo-formulario-proyecto--REACT-VERSION-/src/pages/GraduatedProfile.css";

export const GraduatedProfile = () => {
  const [profile, setProfile] = useState(null);

  const getCurrentProfile = async () => {
    // ... (Tu lógica de fetching sigue siendo la misma)
    try {
      const fetchProfile = await fetch(
        "http://localhost:5000/api/auth/profile",
        {
          method: "GET",
          credentials: "include",
        }
      );

      const data = await fetchProfile.json();
      const dataProfile = data.getByID;
      console.log(dataProfile);

      setProfile(dataProfile);
    } catch (error) {
      console.log("Error interno del servidor " + error);
    }
  };

  useEffect(() => {
    getCurrentProfile();
  }, []);

  if (!profile)
    return (
      <div className="vr-container" style={{ justifyContent: "start" }}>
        <div
          className="vr-content"
          style={{ textAlign: "center", marginTop: "50px" }}
        >
          <h1 className="main-title">ACCESO AL ARCHIVO DE EGRESADO</h1>
          <div
            className="loading-spinner"
            style={{ margin: "20px auto" }}
          ></div>
          <p className="vr-label">Cargando perfil...</p>
        </div>
      </div>
    );

  return (
    // Utilizamos el contenedor principal para el fondo oscuro y el efecto
    <div className="vr-container">
      {/* Puedes agregar un efecto de scan-line aquí si lo deseas */}
      <div className="scan-line"></div>

      {/* Contenido centrado y con ancho máximo */}
      <div className="vr-content">
        {/* Título principal del sistema */}
        <h1 className="main-title">ARCHIVO DE EGRESADO</h1>

        {/* Panel principal del contenido (simulando menu-panel/info-panel) */}
        <div className="menu-panel">
          {/* SIMULACIÓN DE INFORMACIÓN VR */}
          <div className="form-section">
            <div className="form-section-title">
              id:{profile.id}
              <span
                style={{ float: "right", fontSize: "0.8rem", opacity: 0.7 }}
              >
                locacion:{profile.location}
              </span>
            </div>

            {/* Header del Perfil (Avatar y Nombre) */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "1.5rem",
                marginBottom: "20px",
              }}
            >
              <img
                src={profile.avatar_url || avatar}
                alt="Avatar"
                // El width/height se anulará o ignorará si ya está definido en VrStyles.css
                style={{
                  width: "90px",
                  height: "90px",
                  borderRadius: "50%",
                  objectFit: "cover",
                  border: "2px solid #0ff", // Mantener borde neón
                }}
              />
              <div>
                <h2
                  style={{
                    margin: "0",
                    fontSize: "1.5rem",
                    color: "#0ff",
                    textShadow: "0 0 5px #0ff",
                  }}
                >
                  {profile.first_name} {profile.last_name}
                </h2>
                <p
                  className="vr-label"
                  style={{ margin: "0.2rem 0", fontSize: "0.8rem" }}
                >
                  Estado:{" "}
                  <span className="status-value active">Disponible</span>
                </p>
              </div>
            </div>

            <hr style={{ borderColor: "rgba(0, 255, 255, 0.2)" }} />

            {/* Información del Perfil */}
            <section
              className="info-panel active"
              style={{ marginTop: "20px" }}
            >
              <h3
                className="form-section-title"
                style={{ marginBottom: "15px" }}
              >
                <span style={{ borderBottom: "none", paddingBottom: 0 }}>
                  acerca del usuario
                </span>
              </h3>
              <p>{profile.about_me || "Datos no clasificados."}</p>

              <h3
                className="form-section-title"
                style={{ marginTop: "25px", marginBottom: "15px" }}
              >
                <span style={{ borderBottom: "none", paddingBottom: 0 }}>
                  Aspiraciones
                </span>
              </h3>
              <p>
                {profile.ambitions ||
                  "Objetivos de desarrollo en proceso de carga."}
              </p>

              <h3
                className="form-section-title"
                style={{ marginTop: "25px", marginBottom: "15px" }}
              >
                <span style={{ borderBottom: "none", paddingBottom: 0 }}>
                  especializacion
                </span>
              </h3>
              <p>{profile.specializationProfile.specialization}</p>

              <h3
                className="form-section-title"
                style={{ marginTop: "25px", marginBottom: "15px" }}
              >
                <span style={{ borderBottom: "none", paddingBottom: 0 }}>
                  Contacto
                </span>
              </h3>
              <div className="form-group">
                <p>
                  <strong className="vr-label">Email:</strong> {profile.contact}
                </p>
                <p>
                  <strong className="vr-label">Repositorio:</strong>{" "}
                  <a
                    href={profile.repository_url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {profile.repository_url
                      ? "ACCESO AL ENLACE"
                      : "URL no asignada"}
                  </a>
                </p>
              </div>
            </section>
          </div>

          {/* Acciones de Edición/Logout (Simulando botones VR) */}
          <div className="form-actions">
            <button className="vr-button reset-btn">
              <span style={{ fontSize: "1.2em" }}>&#x2716;</span>
              CERRAR SESIÓN
            </button>
          </div>
        </div>

        {/* Efectos de esquina (decorativos) */}
        <div className="corner corner-tl"></div>
        <div className="corner corner-tr"></div>
        <div className="corner corner-bl"></div>
        <div className="corner corner-br"></div>
      </div>
    </div>
  );
};
