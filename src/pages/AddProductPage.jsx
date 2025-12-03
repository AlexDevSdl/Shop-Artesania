// src/pages/AddProductPage.jsx
import { useNavigate } from "react-router-dom";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { useProducts } from "../context/ProductContext";
import styles from "../css/AddProduct.module.css";

const AddProductSchema = Yup.object().shape({
  name: Yup.string()
    .min(3, "Mínimo 3 caracteres")
    .max(50, "Máximo 50 caracteres")
    .required("El nombre es obligatorio"),
  price: Yup.number()
    .min(1, "El precio debe ser mayor a 0")
    .required("El precio es obligatorio"),
  description: Yup.string()
    .min(10, "La descripción debe tener al menos 10 caracteres")
    .max(300, "Máximo 300 caracteres")
    .required("La descripción es obligatoria"),
  image: Yup.string()
    .url("Debe ser una URL válida[](https://...)")
    .required("La imagen es obligatoria"),
});

function AddProductPage() {
  const { addProduct } = useProducts();
  const navigate = useNavigate();

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <h1 className={styles.title}>Agregar Nuevo Producto</h1>

        <Formik
          initialValues={{
            name: "",
            price: "",
            description: "",
            image: "",
          }}
          validationSchema={AddProductSchema}
          onSubmit={(values, { setSubmitting, resetForm }) => {
            addProduct({
              name: values.name,
              price: Number(values.price),
              description: values.description,
              image: values.image,
            });

            resetForm();
            setSubmitting(false);
            alert("¡Producto agregado con éxito!");
            navigate("/"); // vuelve a la lista de productos
          }}
        >
          {({ values, isSubmitting, setFieldValue }) => (
            <Form className={styles.form}>
              {/* Nombre */}
              <div className={styles.field}>
                <label>Nombre del producto</label>
                <Field name="name" className={styles.input} placeholder="Ej: Mate de algarrobo" />
                <ErrorMessage name="name" component="span" className={styles.error} />
              </div>

              {/* Precio */}
              <div className={styles.field}>
                <label>Precio ($)</label>
                <Field name="price" type="number" className={styles.input} placeholder="2500" />
                <ErrorMessage name="price" component="span" className={styles.error} />
              </div>

              {/* Descripción */}
              <div className={styles.field}>
                <label>Descripción</label>
                <Field
                  as="textarea"
                  name="description"
                  rows="4"
                  className={styles.textarea}
                  placeholder="Contanos sobre este hermoso producto..."
                />
                <ErrorMessage name="description" component="span" className={styles.error} />
              </div>

              {/* URL de imagen + Vista previa */}
              <div className={styles.field}>
                <label>URL de la imagen</label>
                <Field
                  name="image"
                  className={styles.input}
                  placeholder="https://images.unsplash.com/..."
                  onChange={(e) => {
                    setFieldValue("image", e.target.value);
                  }}
                />
                <ErrorMessage name="image" component="span" className={styles.error} />

                {/* Vista previa de la imagen */}
                {values.image && (
                  <div className={styles.preview}>
                    <p className={styles.previewTitle}>Vista previa:</p>
                    <img
                      src={values.image}
                      alt="Preview"
                      className={styles.previewImg}
                      onError={(e) => {
                        e.target.src = "https://via.placeholder.com/300x300.png?text=Imagen+no+válida";
                      }}
                    />
                  </div>
                )}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className={styles.submitBtn}
              >
                {isSubmitting ? "Guardando..." : "Agregar Producto"}
              </button>
            </Form>
          )}
        </Formik>
      </div>
    </div>
  );
}

export default AddProductPage;