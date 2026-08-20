export default function AuthForm({ title, onSubmit, children }) {
  return (
    <section className="auth-page">
      <form className="auth-form" onSubmit={onSubmit}>
        <h1>{title}</h1>
        {children}
      </form>
    </section>
  );
}
