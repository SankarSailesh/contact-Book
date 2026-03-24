const ContactList = ({ contacts, onDelete, onEdit }) => {
  return (
    <div className="list-container">
      <h2>All Contacts</h2>
      {contacts.length === 0 ? <p>No contacts found.</p> : (
        <ul>
          {contacts.map((contact) => (
            <li key={contact._id} className="contact-card">
              <div className="info">
                <strong>{contact.name}</strong>
                <span>{contact.phone}</span>
                <span>{contact.email}</span>
              </div>
              <div className="actions">
                <button onClick={() => onEdit(contact)} className="edit-btn">Edit</button>
                <button onClick={() => onDelete(contact._id)} className="delete-btn">Delete</button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default ContactList;