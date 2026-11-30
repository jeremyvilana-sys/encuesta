const AdminQuestionForm = () => {
  return (
    <form className="form">
      <div className="field">
        <label htmlFor="admin-text">Texto de la pregunta</label>
        <input id="admin-text" name="text" type="text" />
      </div>

      <div className="field">
        <label htmlFor="admin-type">Tipo</label>
        <select id="admin-type" name="type">
          <option value="single">Opción única</option>
          <option value="text">Texto libre</option>
        </select>
      </div>

      <div className="field">
        <label htmlFor="admin-options">Opciones, una por línea</label>
        <textarea
          id="admin-options"
          name="options"
          rows="4"
          aria-describedby="admin-options-help"
        />
        <small id="admin-options-help" className="help">
          Escribe una opción por línea
        </small>
      </div>

      <div className="field field-check">
        <input id="admin-required" name="required" type="checkbox" />
        <label htmlFor="admin-required">Obligatoria</label>
      </div>

      <button type="button">Agregar pregunta</button>
    </form>
  );
};

export default AdminQuestionForm;
