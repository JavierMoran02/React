import { useState } from "react";
import "./css/FAQ.css";

export default function FAQ() {
  const [activeIndex, setActiveIndex] = useState(null);

  const preguntas = [
    {
      pregunta: "¿Qué es MiSitio?",
      respuesta: "Es una plataforma donde puedes aprender y compartir conocimientos sobre desarrollo web y tecnología."
    },
    {
      pregunta: "¿Cuánto cuesta usar MiSitio?",
      respuesta: "El acceso básico es gratuito. Algunos cursos premium tienen un costo adicional."
    },
    {
      pregunta: "¿Puedo acceder desde mi celular?",
      respuesta: "Sí, la plataforma está optimizada para dispositivos móviles."
    }
  ];

  const toggle = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="faq">
      <h2>Preguntas Frecuentes</h2>
      <div className="faq-container">
        {preguntas.map((item, index) => (
          <div key={index} className="faq-item">
            <button className="faq-question" onClick={() => toggle(index)}>
              {item.pregunta}
              <span>{activeIndex === index ? "−" : "+"}</span>
            </button>
            <div className={`faq-answer ${activeIndex === index ? "open" : ""}`}>
              <p>{item.respuesta}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
