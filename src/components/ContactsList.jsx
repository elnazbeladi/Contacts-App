import ContactItem from "./ContactItem";

import styles from "./ContactsList.module.css"

function ContactsList({ contacts, deletHandler }) {
  return (
    <div className={styles.container}>
      <h3>Contacts List</h3>
      {contacts.length ? (
        <ul className={styles.contacts}>
          {contacts.map((contact) => (
            <ContactItem key={contact.id} data={contact} deletHandler={deletHandler} />
          ))}
        </ul>
      ) : (
        <p className={styles.message}>NO Contacts Yet!</p>
      )}
    </div>
  );
}

export default ContactsList;
