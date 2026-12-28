"use client";

import { useId, useState } from "react";
import styles from "./ContactFaq.module.scss";

type Faq = { id: number | string; question: string; answer: string };

export default function ContactFaq({ faqs }: { faqs: Faq[] }) {
  const [active, setActive] = useState<number | null>(0);
  const id = useId();
  if (!faqs.length) return null;

  return (
    <section data-motion="faq" className={styles.section} aria-labelledby="contact-faq-title">
      <div className="container">
        <div className={styles.layout}>
          <div data-faq-intro="" className={styles.intro}>
            <span className={styles.symbol} aria-hidden="true">
              <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                <path d="M26 15.5a10 10 0 0 1-10 10h-1.5L9 28v-5.1a10 10 0 1 1 17-7.4Z" />
                <path d="M13.1 12.1a3.1 3.1 0 1 1 5.1 2.4c-1.4 1.1-2.2 1.7-2.2 3.3" />
                <path d="M16 21h.01" strokeWidth="2.7" />
              </svg>
            </span>
            <span className={styles.eyebrow}>الدعم والمساعدة</span>
            <h2 id="contact-faq-title">الأسئلة الشائعة</h2>
            <p>إجابات على استفساراتك حول الطلبات والدفع والتوصيل.</p>
            <a className={styles.contactLink} href="#contact-form">
              تواصل مع فريقنا
              <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M15 10H5m0 0 4-4m-4 4 4 4" />
              </svg>
            </a>
          </div>
          <div className={styles.items}>
            {faqs.map((faq, index) => {
              const expanded = active === index;
              const buttonId = `${id}-question-${index}`;
              const panelId = `${id}-answer-${index}`;
              return (
                <div data-faq-item="" className={styles.item} data-open={expanded} key={faq.id}>
                  <button type="button" className={styles.question} id={buttonId}
                    aria-expanded={expanded} aria-controls={panelId}
                    onClick={() => setActive(current => current === index ? null : index)}>
                    <span>{faq.question}</span>
                    <span className={styles.toggle} aria-hidden="true" />
                  </button>
                  <div className={styles.answerPanel} id={panelId} role="region" aria-labelledby={buttonId}
                    aria-hidden={!expanded} inert={!expanded}>
                    <div className={styles.answerInner}><div className={styles.answer}><p>{faq.answer}</p></div></div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
