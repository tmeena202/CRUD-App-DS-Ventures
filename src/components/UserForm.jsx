import { formFields } from "../config/formFields";

export default function UserForm({
  formData,
  setFormData,
  handleSubmit,
  editMode,
}) {
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-gray-50 p-6 rounded-xl shadow-sm mb-8"
    >
      <h2 className="text-xl font-semibold mb-4 text-gray-700">
        {editMode ? "Update User" : "Add New User"}
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {formFields.map((field) => (
          <div key={field.name} className="flex flex-col">
            <label className="text-sm font-medium text-gray-600 mb-1">
              {field.label}
            </label>

            <input
              type={field.type}
              name={field.name}
              value={formData[field.name] || ""}
              onChange={handleChange}
              required={field.required}
              pattern={field.pattern}
              className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-black"
              placeholder={`Enter ${field.label}`}
            />
          </div>
        ))}
      </div>

      <button
        type="submit"
        className="mt-6 w-full bg-black text-white py-2 rounded-lg hover:bg-gray-800 transition"
      >
        {editMode ? "Update User" : "Create User"}
      </button>
    </form>
  );
}
