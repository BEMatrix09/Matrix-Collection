"use client";
import { useState } from "react";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", mobile: "" });
  const [sent, setSent] = useState(false);

  function onChange(e) {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  }
  function onSubmit(e) {
    e.preventDefault();
    setSent(true);
    console.log("Contact form:", form);
  }

  return (
    <>
      <h1>Contact</h1>
      {!sent ? (
        <form className="contact-form" onSubmit={onSubmit} style={{marginTop:12}}>
          <label className="label">Name</label>
          <input className="input" name="name" value={form.name} onChange={onChange} required/>
          <label className="label" style={{marginTop:8}}>Email</label>
          <input className="input" name="email" type="email" value={form.email} onChange={onChange} required/>
          <label className="label" style={{marginTop:8}}>Mobile</label>
          <input className="input" name="mobile" value={form.mobile} onChange={onChange} required/>
          <div style={{marginTop:10}}>
            <button className="submit-btn" type="submit">Send</button>
          </div>
        </form>
      ) : (
        <div style={{marginTop:12}}>
          <p>Thanks, we received your info and will contact you soon.</p>
        </div>
      )}
    </>
  );
}
