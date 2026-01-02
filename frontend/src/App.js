import React, { useState, useEffect } from "react";
import axios from "axios";
import ContactForm from "./components/ContactForm";
import ContactList from "./components/ContactList";

const App = () => {
  const [contacts, setContacts] = useState([]);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  useEffect(() => {
    axios.get('https://contact-app-6jv7.onrender.com/api/contacts')
      .then((res) => setContacts(res.data));
  }, []);

  const isInvalid =
    !formData.name || !formData.phone || !/\S+@\S+\.\S+/.test(formData.email);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await axios.post(
      "https://contact-app-6jv7.onrender.com/api/contacts",
      formData
    );
    setContacts([res.data, ...contacts]);
    setFormData({ name: "", email: "", phone: "", message: "" });
  };

  const handleDelete = async (id) => {
    await axios.delete(`http://localhost:5000/api/contacts/${id}`);
    setContacts(contacts.filter((c) => c._id !== id));
  };

  return (
    <div className="bg-gray-100 min-h-screen p-10 grid grid-cols-1 md:grid-cols-3 gap-8">
      <div className="md:col-span-1">
        <ContactForm
          formData={formData}
          setFormData={setFormData}
          onSubmit={handleSubmit}
          isInvalid={isInvalid}
        />
      </div>
      <div className="md:col-span-2">
        <ContactList contacts={contacts} onDelete={handleDelete} />
      </div>
    </div>
  );
};

export default App;
