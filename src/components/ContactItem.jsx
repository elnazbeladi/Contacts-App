import styles from "./ContactItem.module.css";

function ContactItem({
  data: { id, name, lastName, email, phone },
  deletHandler,
}) {
  return (
    <li className={styles.item}>
      <p>
        {name} {lastName}
      </p>
      <p>
        <span>📞</span> {phone}
      </p>
      <p>
        <span>📮</span>
        {email}
      </p>
      <button onClick={() => deletHandler(id)}>🗑️</button>
    </li>
  );
}

export default ContactItem;
