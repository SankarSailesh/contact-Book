import { useState, useEffect } from "react";
import API from "./api";
import ContactForm from "./ContactForm";
import ContactList from "./ContactList";
import "./App.css";

function App() {
  const [contacts, setContacts] = useState([]);
  const [editContact, setEditContact] = useState(null);

  // 1. డేటాను ఫెచ్ చేయడం
  const fetchContacts = async () => {
    try {
      const res = await API.get("/");
      setContacts(res.data);
    } catch (err) {
      console.log("Error fetching contacts", err);
    }
  };

  useEffect(() => {
    fetchContacts();
  }, []);

  // 2. యాడ్ మరియు అప్‌డేట్ ఆపరేషన్
  const handleSave = async (contactData) => {
    try {
      if (editContact) {
        await API.put(`/${editContact._id}`, contactData);
        setEditContact(null);
      } else {
        await API.post("/", contactData);
      }
      fetchContacts();
    } catch (err) {
      console.log("Error saving contact", err);
    }
  };

  // 3. డిలీట్ ఆపరేషన్
  const handleDelete = async (id) => {
    try {
      await API.delete(`/${id}`);
      fetchContacts();
    } catch (err) {
      console.log("Error deleting contact", err);
    }
  };

  return (
    <div className="App">
      <h1>Contact Book</h1>
      <ContactForm onSave={handleSave} editContact={editContact} />
      <ContactList
        contacts={contacts}
        onDelete={handleDelete}
        onEdit={(contact) => setEditContact(contact)}
      />
    </div>
  );
}

export default App;