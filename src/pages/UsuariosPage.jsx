import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Container,
  Row,
  Col,
  Form,
  Button,
  Card,
  Nav,
  Alert,
} from "react-bootstrap";
import AuthService from "../services/AuthService";

const UsuariosPage = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("login");
  const [formData, setFormData] = useState({ nombre: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const res = await AuthService.login({
        email: formData.email,
        password: formData.password,
      });
      if (res.status === 200) {
        navigate("/dashboard");
      }
    } catch (err) {
      setError("Credenciales incorrectas o cuenta no encontrada.");
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const res = await AuthService.register({
        nombre: formData.nombre,
        email: formData.email,
        password: formData.password,
      });
      if (res.status === 200 || res.status === 201) {
        setSuccess("Usuario registrado exitosamente. ¡Ahora puedes iniciar sesión!");
        setActiveTab("login");
        setFormData({ nombre: "", email: "", password: "" });
      }
    } catch (err) {
      setError("No se pudo registrar el usuario. Verifica los datos.");
    }
  };

  const passwordTooShort = formData.password && formData.password.length < 8;

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #0d6efd, #6c63ff)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Container>
        <Row className="justify-content-center">
          <Col md={10} lg={8}>
            <Card className="shadow-lg p-5 rounded-4">
              <h2 className="text-center mb-4 text-primary fw-bold">
                Bienvenido a tus finanzas personales 💰
              </h2>

              <Nav fill variant="tabs" activeKey={activeTab} onSelect={(k) => setActiveTab(k)}>
                <Nav.Item>
                  <Nav.Link eventKey="login">Iniciar sesión</Nav.Link>
                </Nav.Item>
                <Nav.Item>
                  <Nav.Link eventKey="register">Registrarse</Nav.Link>
                </Nav.Item>
              </Nav>

              <Card.Body>
                {error && <Alert variant="danger">{error}</Alert>}
                {success && <Alert variant="success">{success}</Alert>}

                {activeTab === "login" ? (
                  <>
                    <Form onSubmit={handleLogin}>
                      <Form.Group className="mb-3">
                        <Form.Label>Email</Form.Label>
                        <Form.Control
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="Ingrese su correo"
                          required
                        />
                      </Form.Group>

                      <Form.Group className="mb-3">
                        <Form.Label>Contraseña</Form.Label>
                        <Form.Control
                          type="password"
                          name="password"
                          value={formData.password}
                          onChange={handleChange}
                          placeholder="Ingrese su contraseña"
                          required
                        />
                        {passwordTooShort && (
                          <Form.Text className="text-danger fw-semibold">
                            La contraseña debe tener al menos 8 caracteres.
                          </Form.Text>
                        )}
                      </Form.Group>

                      <Button
                        variant={passwordTooShort ? "secondary" : "primary"}
                        type="submit"
                        className="w-100 py-2 fw-semibold"
                        disabled={passwordTooShort}
                        style={{
                          opacity: passwordTooShort ? 0.7 : 1,
                          cursor: passwordTooShort ? "not-allowed" : "pointer",
                        }}
                      >
                        Ingresar
                      </Button>
                    </Form>

                    <div className="text-center mt-3">
                      <p className="mb-0">
                        ¿No tienes cuenta?{" "}
                        <Button
                          variant="link"
                          className="p-0 text-decoration-none fw-bold"
                          onClick={() => setActiveTab("register")}
                        >
                          Regístrate aquí
                        </Button>
                      </p>
                    </div>
                  </>
                ) : (
                  <>
                    <Form onSubmit={handleRegister}>
                      <Form.Group className="mb-3">
                        <Form.Label>Nombre</Form.Label>
                        <Form.Control
                          type="text"
                          name="nombre"
                          value={formData.nombre}
                          onChange={handleChange}
                          placeholder="Tu nombre completo"
                          required
                        />
                      </Form.Group>

                      <Form.Group className="mb-3">
                        <Form.Label>Email</Form.Label>
                        <Form.Control
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="Tu correo electrónico"
                          required
                        />
                      </Form.Group>

                      <Form.Group className="mb-3">
                        <Form.Label>Contraseña</Form.Label>
                        <Form.Control
                          type="password"
                          name="password"
                          value={formData.password}
                          onChange={handleChange}
                          placeholder="Crea una contraseña segura"
                          required
                        />
                        {passwordTooShort && (
                          <Form.Text className="text-danger fw-semibold">
                            La contraseña debe tener al menos 8 caracteres.
                          </Form.Text>
                        )}
                      </Form.Group>

                      <Button
                        variant={passwordTooShort ? "secondary" : "success"}
                        type="submit"
                        className="w-100 py-2 fw-semibold"
                        disabled={passwordTooShort}
                        style={{
                          opacity: passwordTooShort ? 0.7 : 1,
                          cursor: passwordTooShort ? "not-allowed" : "pointer",
                        }}
                      >
                        Registrarse
                      </Button>
                    </Form>

                    <div className="text-center mt-3">
                      <p className="mb-0">
                        ¿Ya tienes una cuenta?{" "}
                        <Button
                          variant="link"
                          className="p-0 text-decoration-none fw-bold"
                          onClick={() => setActiveTab("login")}
                        >
                          Inicia sesión
                        </Button>
                      </p>
                    </div>
                  </>
                )}
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default UsuariosPage;
