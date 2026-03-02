import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function AuthPage() {
  const [mode, setMode] = useState("login"); // login | register
  const navigate = useNavigate();

  return (
    <main className="page page-auth">
      <section className="brand">
        <div className="brand__icon" aria-hidden="true">
          <i className="fa-solid fa-heart"></i>
        </div>
        <h1 className="brand__name">MedSearch</h1>
        <p className="brand__tagline">Dərman axtarış platforması</p>
      </section>

      <section className="card" aria-live="polite">
        {mode === "login" ? (
          <div className="card__panel">
            <h2 className="card__title">Giriş</h2>

            <form
              className="form"
              onSubmit={(e) => {
                e.preventDefault();
                navigate("/home");
              }}
            >
              <label className="field">
                <span className="field__label">Email</span>
                <span className="input">
                  <i className="fa-regular fa-envelope input__icon" aria-hidden="true"></i>
                  <input className="input__control" type="email" placeholder="example@email.com" required />
                </span>
              </label>

              <label className="field">
                <span className="field__label">Şifrə</span>
                <span className="input">
                  <i className="fa-solid fa-lock input__icon" aria-hidden="true"></i>
                  <input className="input__control" type="password" placeholder="••••••••" required />
                </span>
              </label>

              <button className="btn btn--primary" type="submit">
                Daxil ol
              </button>

              <p className="hint">
                <a
                  className="link link--primary"
                  href="#"
                  onClick={(e) => {
                    e.preventDefault();
                    setMode("register");
                  }}
                >
                  Hesabınız yoxdur? Qeydiyyatdan keçin
                </a>
              </p>

              <p className="hint">
                <a
                  className="link"
                  href="#"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate("/home");
                  }}
                >
                  Qonaq kimi davam et
                </a>
              </p>
            </form>
          </div>
        ) : (
          <div className="card__panel">
            <h2 className="card__title">Qeydiyyat</h2>

            <form
              className="form"
              onSubmit={(e) => {
                e.preventDefault();
                navigate("/home");
              }}
            >
              <label className="field">
                <span className="field__label">Adınız və Soyadınız</span>
                <span className="input">
                  <i className="fa-regular fa-user input__icon" aria-hidden="true"></i>
                  <input className="input__control" type="text" placeholder="Adınızı daxil edin" required />
                </span>
              </label>

              <label className="field">
                <span className="field__label">Email</span>
                <span className="input">
                  <i className="fa-regular fa-envelope input__icon" aria-hidden="true"></i>
                  <input className="input__control" type="email" placeholder="example@email.com" required />
                </span>
              </label>

              <label className="field">
                <span className="field__label">Şifrə</span>
                <span className="input">
                  <i className="fa-solid fa-lock input__icon" aria-hidden="true"></i>
                  <input className="input__control" type="password" placeholder="••••••••" required />
                </span>
              </label>

              <label className="field">
                <span className="field__label">Şifrəni təsdiqlə</span>
                <span className="input">
                  <i className="fa-solid fa-lock input__icon" aria-hidden="true"></i>
                  <input className="input__control" type="password" placeholder="••••••••" required />
                </span>
              </label>

              <button className="btn btn--primary" type="submit">
                Qeydiyyatdan keç
              </button>

              <p className="hint">
                <a
                  className="link link--primary"
                  href="#"
                  onClick={(e) => {
                    e.preventDefault();
                    setMode("login");
                  }}
                >
                  Artıq hesabınız var? Daxil olun
                </a>
              </p>

              <p className="hint">
                <a
                  className="link"
                  href="#"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate("/home");
                  }}
                >
                  Qonaq kimi davam et
                </a>
              </p>
            </form>
          </div>
        )}
      </section>

      <footer className="footnote">Məlumatlarınız təhlükəsizdir və qorunur</footer>
    </main>
  );
}