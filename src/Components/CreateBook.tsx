import { useState } from 'react';
import styles from './CreateBook.module.css';

type Book = {
  title: string;
  author: string;
  isbn: string;
  price: string;
  image: string;
  description: string;
  isExist: boolean;
};

function CreateBook() {
  const [book, setBook] = useState<Book>({
    title: '',
    author: '',
    isbn: '',
    price: '',
    image: '',
    description: '',
    isExist: false,
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value, type } = e.target;

    setBook(prev => ({
      ...prev,
      [name]:
        type === 'checkbox'
          ? (e.target as HTMLInputElement).checked
          : value,
    }));
  };

  const validatePrice = (price: string) =>
    /^\d+(\.\d+)?$/.test(price);

  const handleSubmit = () => {
    const { title, author, isbn, price, image, description } = book;

    if (!title || !author || !isbn || !price || !image || !description) {
      alert('Всі поля обовʼязкові');
      return;
    }

    if (!validatePrice(price)) {
      alert('price має бути числом');
      return;
    }

    alert(`
title: ${book.title}
author: ${book.author}
ISBN: ${book.isbn}
price: ${book.price}
image: ${book.image}
description: ${book.description}
isExist: ${book.isExist ? 'так' : 'ні'}
    `);
  };
  return (
    <div className={styles.form}>
      <div className={styles.title}>НОВА КНИГА</div>

      <input className={styles.input} name="title" placeholder="title *" onChange={handleChange} />
      <input className={styles.input} name="author" placeholder="author *" onChange={handleChange} />
      <input className={styles.input} name="isbn" placeholder="ISBN *" onChange={handleChange} />
      <input className={styles.input} name="price" placeholder="price *" onChange={handleChange} />
      <input className={styles.input} name="image" placeholder="image *" onChange={handleChange} />

      <textarea
        className={styles.textarea}
        name="description"
        placeholder="description *"
        onChange={handleChange}
      />

      <label className={styles.checkboxRow}>
        <span>isExist</span>
        <input type="checkbox" name="isExist" onChange={handleChange} />
      </label>
      <button className={styles.button} onClick={handleSubmit}>
        ЗБЕРЕГТИ
      </button>
    </div>
  );
}

export default CreateBook;
