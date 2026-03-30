'use client';
import { useEffect, useState, useRef } from 'react';
import emailjs from '@emailjs/browser';
import styles from './ContactModal.module.css';

export default function ContactModal({ isOpen, onClose }) {
  const [status, setStatus] = useState('idle'); // 'idle' | 'sending' | 'success' | 'error'
  const form = useRef();

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      // Сбрасываем статус при новом открытии
      setStatus('idle');
    } else {
      document.body.style.overflow = '';
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const sendEmail = (e) => {
    e.preventDefault();
    setStatus('sending');

    // Ключи извлекаются из окружения
    const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || 'SERVICE_ID_PLACEHOLDER';
    const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID || 'TEMPLATE_ID_PLACEHOLDER';
    const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || 'PUBLIC_KEY_PLACEHOLDER';

    // Для целей демо без реальных ключей мы просто имитируем успешную отправку
    if (serviceId === 'SERVICE_ID_PLACEHOLDER') {
      setTimeout(() => {
        setStatus('success');
        setTimeout(() => onClose(), 3000);
      }, 1000);
      return;
    }

    emailjs
      .sendForm(serviceId, templateId, form.current, {
        publicKey: publicKey,
      })
      .then(
        () => {
          setStatus('success');
          setTimeout(() => {
            onClose();
          }, 3000); // Авто-закрытие
        },
        (error) => {
          console.error('FAILED...', error.text);
          setStatus('error');
        },
      );
  };

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <button className={styles.closeBtn} onClick={onClose}>×</button>
        <h2 className={styles.title}>Оставить заявку</h2>
        
        {status === 'success' ? (
          <div className={styles.successMessage}>
            <p>✅ Заявка успешно отправлена!</p>
            <p>Наши инженеры свяжутся с вами для уточнения деталей.</p>
          </div>
        ) : (
          <>
            <p className={styles.desc}>Оставьте контакты, и наши инженеры свяжутся с вами для обсуждения задачи.</p>
            <form ref={form} className={styles.form} onSubmit={sendEmail}>
               <div className={styles.field}>
                 <label className={styles.label}>Имя</label>
                 <input type="text" name="user_name" placeholder="Ваше имя" className={styles.input} required disabled={status === 'sending'} />
               </div>
               <div className={styles.field}>
                 <label className={styles.label}>Телефон</label>
                 <input type="tel" name="user_phone" placeholder="+7 (___)" className={styles.input} required disabled={status === 'sending'} />
               </div>
               <div className={styles.field}>
                 <label className={styles.label}>Комментарий (Необязательно)</label>
                 <textarea name="message" placeholder="Какое оборудование вас интересует?" className={styles.textarea} rows={3} disabled={status === 'sending'}></textarea>
               </div>
               <button type="submit" className={styles.submitBtn} disabled={status === 'sending'} style={{opacity: status === 'sending' ? 0.7 : 1}}>
                 {status === 'sending' ? 'Отправка...' : 'Отправить запрос'}
               </button>
               {status === 'error' && <p className={styles.errorText}>Ошибка при отправке. Пожалуйста, позвоните нам напрямую.</p>}
            </form>
          </>
        )}
      </div>
    </div>
  );
}
