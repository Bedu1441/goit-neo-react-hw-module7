import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addContact } from "../../redux/contactsOps";
import { selectContacts } from "../../redux/selectors";

import css from "./ContactForm.module.css";

export default function ContactForm() {
  const dispatch = useDispatch();
  const contacts = useSelector(selectContacts);

  const [name, setName] = useState("");
  const [number, setNumber] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const normalizedName = name.trim().toLowerCase();
    if (!normalizedName || !number.trim()) return;

    const exists = contacts.some(
      (c) => c.name.trim().toLowerCase() === normalizedName
    );

    if (exists) {
      alert(`${name.trim()} is already in contacts.`);
      return;
    }

    dispatch(addContact({ name, number }));
    setName("");
    setNumber("");
  };

  return (
    <form className={css.form} onSubmit={handleSubmit}>
      <label className={css.label}>
        Name
        <input
          className={css.input}
          value={name}
          onChange={(e) => setName(e.target.value)}
          name="name"
          required
        />
      </label>

      <label className={css.label}>
        Number
        <input
          className={css.input}
          value={number}
          onChange={(e) => setNumber(e.target.value)}
          name="number"
          required
        />
      </label>

      <button className={css.button} type="submit">
        Add contact
      </button>
    </form>
  );
}
