const RegisterForm = () => {
  return (
    <form className="form">
      <div className="field">
        <label htmlFor="register-name">Nombre</label>
        <input id="register-name" name="name" type="text" />
      </div>

      <div className="field">
        <label htmlFor="register-email">Correo</label>
        <input
          id="register-email"
          name="email"
          type="email"
          aria-describedby="register-email-help"
        />
        <small id="register-email-help" className="help">
          Usa tu correo institucional.
        </small>
      </div>

      <div className="field">
        <label htmlFor="register-career">Carrera</label>
        <input id="register-career" name="career" type="text" />
      </div>
    </form>
  );
};

export default RegisterForm;
