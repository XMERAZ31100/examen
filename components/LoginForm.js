function LoginForm({ onLoginSuccess }) {
  try {
    const [email, setEmail] = React.useState('');
    const [password, setPassword] = React.useState('');
    const [error, setError] = React.useState('');
    const [loading, setLoading] = React.useState(false);

    const handleSubmit = async (e) => {
      e.preventDefault();
      setError('');
      setLoading(true);

      try {
        const result = await loginUser(email, password);
        if (result.success) {
          onLoginSuccess();
        } else {
          setError(result.error);
        }
      } catch (err) {
        setError('Error al iniciar sesión');
      } finally {
        setLoading(false);
      }
    };

    return (
      <div className="card max-w-md w-full" data-name="login-form" data-file="components/LoginForm.js">
        <div className="text-center mb-8">
          <div className="w-20 h-20 mx-auto rounded-full flex items-center justify-center mb-4 bg-[var(--secondary-color)]">
            <div className="icon-lock text-4xl text-[var(--accent-color)]"></div>
          </div>
          <h1 className="text-3xl font-bold text-[var(--text-primary)] mb-2">Bienvenida</h1>
          <p className="text-[var(--text-secondary)]">Inicia sesión en tu cuenta</p>
        </div>

        {error && (
          <div className="mb-4 p-3 bg-red-100 border border-red-300 text-red-700 rounded-lg text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="block text-[var(--text-primary)] font-medium mb-2">Email</label>
            <input
              type="email"
              className="input-field"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="ejemplo@correo.com"
              required
            />
          </div>

          <div className="mb-6">
            <label className="block text-[var(--text-primary)] font-medium mb-2">Contraseña</label>
            <input
              type="password"
              className="input-field"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
            />
          </div>

          <button
            type="submit"
            className="btn-primary w-full"
            disabled={loading}
          >
            {loading ? 'Ingresando...' : 'Iniciar Sesión'}
          </button>
        </form>

        <div className="mt-6 p-4 bg-[var(--secondary-color)] rounded-lg">
          <p className="text-xs text-[var(--text-secondary)] font-medium mb-2">Credenciales de prueba:</p>
          <p className="text-xs text-[var(--text-primary)]">Super Usuario: super@test.com / super123</p>
          <p className="text-xs text-[var(--text-primary)]">Admin: admin@test.com / admin123</p>
          <p className="text-xs text-[var(--text-primary)]">Usuario: user@test.com / user123</p>
        </div>
      </div>
    );
  } catch (error) {
    console.error('LoginForm component error:', error);
    return null;
  }
}