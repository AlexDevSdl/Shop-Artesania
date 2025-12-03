// src/pages/Contact.jsx
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import styles from "../css/Contact.module.css";

const ContactSchema = Yup.object().shape({
  name: Yup.string()
    .min(2, "Muy corto")
    .max(50, "Máximo 50 caracteres")
    .required("Tu nombre es obligatorio"),
  email: Yup.string()
    .email("Email no válido")
    .required("Necesitamos tu email para responderte"),
  message: Yup.string()
    .min(10, "El mensaje es muy corto")
    .max(500, "Máximo 500 caracteres")
    .required("¡Contanos en qué podemos ayudarte!"),
});

function Contact() {
  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <h1 className={styles.title}>Contacto</h1>
        <p className={styles.subtitle}>
          ¿Tenés una consulta, querés hacer un pedido especial o simplemente saludar?
          <br />
          ¡Escribinos, respondemos siempre con una sonrisa!
        </p>

        <Formik
          initialValues={{ name: "", email: "", message: "" }}
          validationSchema={ContactSchema}
          onSubmit={(values, { resetForm, setSubmitting }) => {
            // Simulamos envío
            setTimeout(() => {
              alert("¡Mensaje enviado con éxito! Pronto te responderemos ");
              resetForm();
              setSubmitting(false);
            }, 800);
          }}
        >
          {({ isSubmitting }) => (
            <Form className={styles.form}>
              <div className={styles.field}>
                <Field
                  name="name"
                  placeholder="Tu nombre"
                  className={styles.input}
                />
                <ErrorMessage name="name" component="span" className={styles.error} />
              </div>

              <div className={styles.field}>
                <Field
                  name="email"
                  type="email"
                  placeholder="tuemail@ejemplo.com"
                  className={styles.input}
                />
                <ErrorMessage name="email" component="span" className={styles.error} />
              </div>

              <div className={styles.field}>
                <Field
                  as="textarea"
                  name="message"
                  rows="6"
                  placeholder="Escribí tu mensaje aquí... ✉️"
                  className={styles.textarea}
                />
                <ErrorMessage name="message" component="span" className={styles.error} />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className={styles.submitBtn}
              >
                {isSubmitting ? "Enviando..." : "Enviar mensaje"}
              </button>
            </Form>
          )}
        </Formik>

        <div className={styles.extraInfo}>
          <p>También podés encontrarnos en:</p>
          <div className={styles.social}>
            <span>Instagram: @artesanias_luna</span>
            <span>WhatsApp: +54 9 11 1234-5678</span>
            <span>Email: hola@artesaniasluna.com</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Contact;