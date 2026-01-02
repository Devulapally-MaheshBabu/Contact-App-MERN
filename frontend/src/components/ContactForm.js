import React from "react";

const ContactForm = ({ formData, setFormData, onSubmit, isInvalid }) => (
  <form
    onSubmit={onSubmit}
    className="bg-white p-6 rounded shadow border space-y-4"
  >
    <h2 className="text-xl font-bold">Add Contact</h2>
    <input
      className="w-full border p-2 rounded"
      placeholder="Name"
      value={formData.name}
      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
    />
    <input
      className="w-full border p-2 rounded"
      placeholder="Email"
      value={formData.email}
      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
    />
    <input
      className="w-full border p-2 rounded"
      placeholder="Phone"
      value={formData.phone}
      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
    />
    <textarea
      className="w-full border p-2 rounded"
      placeholder="Message"
      value={formData.message}
      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
    />
    <button
      disabled={isInvalid}
      className={`w-full p-2 rounded text-white ${
        isInvalid ? "bg-gray-300" : "bg-blue-600"
      }`}
    >
      Submit
    </button>
  </form>
);

export default ContactForm;
