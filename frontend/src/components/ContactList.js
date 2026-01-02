import React from "react";

const ContactList = ({ contacts, onDelete }) => (
  <div className="bg-white rounded shadow border overflow-hidden">
    <table className="w-full text-left">
      <thead className="bg-gray-50 border-b">
        <tr>
          <th className="p-4">Name</th>
          <th className="p-4">Email</th>
          <th className="p-4">Phone</th>
          <th className="p-4">Action</th>
        </tr>
      </thead>
      <tbody>
        {contacts.map((c) => (
          <tr key={c._id} className="border-b">
            <td className="p-4">{c.name}</td>
            <td className="p-4">{c.email}</td>
            <td className="p-4">{c.phone}</td>
            <td className="p-4">
              <button onClick={() => onDelete(c._id)} className="text-red-500">
                Delete
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

export default ContactList;
