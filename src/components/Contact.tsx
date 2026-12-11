'use client';

import { FormEvent, useState } from 'react';
import Image from 'next/image';
import { Banner } from '@/components/Banner';
import { contact } from '@/data/company';
import { offices } from '@/data/content';

export function Contact() {
  const [sent, setSent] = useState(false);
  return (
    <>
      <Banner
        title="Tell us what you want to ship."
        text="Reach out and we will get in touch within 24 hours."
        crumbs={[
          { label: 'Home', href: '/' },
          { label: 'Contact' },
        ]}
      />
      <section className="block">
        <div className="wrap grid2">
          <form
            className="form"
            onSubmit={(e: FormEvent) => {
              e.preventDefault();
              setSent(true);
            }}
          >
            <label>
              Name
              <input required name="name" />
            </label>
            <label>
              Work email
              <input required type="email" name="email" />
            </label>
            <label>
              Company
              <input name="company" />
            </label>
            <label>
              Project notes
              <textarea required name="message" rows={5} />
            </label>
            <button className="btn" type="submit">
              {sent ? 'Received — email us to continue' : 'Send message'}
            </button>
            {sent ? <p>Write to {contact.email}</p> : null}
          </form>
          <aside>
            {offices.map((o) => (
              <article className="office-card" key={o.city} style={{ marginBottom: 16 }}>
                <div className="office-pic">
                  <Image src={o.image} alt="" fill sizes="40vw" unoptimized loading="lazy" decoding="async" />
                </div>
                <div className="pad">
                  <h3>
                    {o.city}, {o.country}
                  </h3>
                  <p>{o.address}</p>
                </div>
              </article>
            ))}
            <p>
              <a href={`mailto:${contact.email}`}>{contact.email}</a>
              <br />
              <a href={contact.phoneHref}>{contact.phone}</a>
            </p>
          </aside>
        </div>
      </section>
    </>
  );
}
