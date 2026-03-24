import { useState, useEffect } from "react";

const ContactForm = ({ onSave, editContact }) => {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");

  useEffect(() => {
    if (editContact) {
      setName(editContact.name);
      setPhone(editContact.phone);
      setEmail(editContact.email);
    } else {
      setName("");
      setPhone("");
      setEmail("");
    }
  }, [editContact]);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({ name, phone, email });
    setName("");
    setPhone("");
    setEmail("");
  };

  return (
    <div className="form-container">
      <form onSubmit={handleSubmit}>
        <input type="text" placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} required />
        <input type="text" placeholder="Phone" value={phone} onChange={(e) => setPhone(e.target.value)} required />
        <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        <button type="submit" className={editContact ? "update-btn" : "add-btn"}>
          {editContact ? "Update Contact" : "Add Contact"}
        </button>
      </form>
    </div>
  );
};

export default ContactForm;