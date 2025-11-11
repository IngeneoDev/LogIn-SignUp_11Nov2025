import { useState, useRef } from 'react';
import { Mail, Lock, User, Eye, EyeOff, ArrowRight } from 'lucide-react';

type AuthMode = 'login' | 'signup';

interface FormData {
  name?: string;
  email: string;
  password: string;
  confirmPassword?: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  password?: string;
  confirmPassword?: string;
}

export default function AuthPage() {
  const [mode, setMode] = useState<AuthMode>('login');
  const [formData, setFormData] = useState<FormData>({
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [focusedField, setFocusedField] = useState<string | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (mode === 'signup' && !formData.name?.trim()) {
      newErrors.name = 'El nombre es requerido';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'El email es requerido';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Email inválido';
    }

    if (!formData.password) {
      newErrors.password = 'La contraseña es requerida';
    } else if (formData.password.length < 6) {
      newErrors.password = 'La contraseña debe tener al menos 6 caracteres';
    }

    if (mode === 'signup') {
      if (!formData.confirmPassword) {
        newErrors.confirmPassword = 'Confirmar contraseña es requerido';
      } else if (formData.password !== formData.confirmPassword) {
        newErrors.confirmPassword = 'Las contraseñas no coinciden';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleModeSwitch = (newMode: AuthMode) => {
    if (newMode === mode) return;
    setIsTransitioning(true);
    setTimeout(() => {
      setMode(newMode);
      setFormData({
        name: '',
        email: '',
        password: '',
        confirmPassword: '',
      });
      setErrors({});
      setFocusedField(null);
      setIsTransitioning(false);
    }, 300);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    if (errors[name as keyof FormErrors]) {
      setErrors(prev => ({
        ...prev,
        [name]: undefined
      }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      console.log(`${mode === 'login' ? 'Login' : 'Sign Up'} submitted:`, formData);
      alert(`${mode === 'login' ? 'Iniciando sesión' : 'Registrándose'}...`);
    }
  };

  const getFieldBorderClass = (fieldName: string, hasError: boolean) => {
    if (hasError) {
      return 'border-red-500 dark:border-red-400 bg-red-50 dark:bg-red-900/20';
    }
    if (focusedField === fieldName) {
      return 'border-blue-500 dark:border-blue-400 bg-blue-50 dark:bg-blue-900/20 shadow-lg shadow-blue-200 dark:shadow-blue-900/50';
    }
    return 'border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-800 hover:border-gray-400 dark:hover:border-gray-500';
  };

  const getIconColor = (fieldName: string) => {
    if (focusedField === fieldName) {
      return 'text-blue-600 dark:text-blue-400';
    }
    return 'text-gray-400 dark:text-gray-500';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 flex items-center justify-center p-4 sm:p-6 lg:p-8">
      {/* Elementos decorativos de fondo */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-200 dark:bg-blue-900 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-indigo-200 dark:bg-indigo-900 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse" />
      </div>

      {/* Contenedor principal */}
      <div className="relative z-10 w-full max-w-md">
        <div
          ref={containerRef}
          className={`bg-white dark:bg-slate-900 rounded-2xl shadow-2xl overflow-hidden transition-all duration-300 ${
            isTransitioning ? 'opacity-0 scale-95' : 'opacity-100 scale-100'
          }`}
        >
          {/* Header con tabs */}
          <div className="bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-700 dark:to-indigo-700 p-1 flex">
            <button
              onClick={() => handleModeSwitch('login')}
              className={`flex-1 py-3 px-4 font-semibold transition-all duration-300 text-sm sm:text-base ${
                mode === 'login'
                  ? 'bg-white dark:bg-slate-900 text-blue-600 dark:text-blue-400 rounded-lg shadow-lg'
                  : 'text-white hover:bg-white/10'
              }`}
            >
              Iniciar Sesión
            </button>
            <button
              onClick={() => handleModeSwitch('signup')}
              className={`flex-1 py-3 px-4 font-semibold transition-all duration-300 text-sm sm:text-base ${
                mode === 'signup'
                  ? 'bg-white dark:bg-slate-900 text-blue-600 dark:text-blue-400 rounded-lg shadow-lg'
                  : 'text-white hover:bg-white/10'
              }`}
            >
              Registrarse
            </button>
          </div>

          {/* Contenido del formulario */}
          <div className="p-6 sm:p-8">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-2 animate-slide-in-up">
              {mode === 'login' ? 'Bienvenido de vuelta' : 'Crear cuenta'}
            </h2>
            <p className="text-gray-600 dark:text-gray-400 mb-8 animate-slide-in-up" style={{ animationDelay: '0.1s' }}>
              {mode === 'login'
                ? 'Ingresa tus credenciales para acceder'
                : 'Completa el formulario para registrarte'}
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Campo de nombre (solo para signup) */}
              {mode === 'signup' && (
                <div
                  className="animate-slide-in-up"
                  style={{ animationDelay: '0.2s' }}
                >
                  <div
                    className={`relative group ${
                      focusedField === 'name' ? 'animate-input-focus' : ''
                    }`}
                  >
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <User
                        className={`w-5 h-5 transition-colors duration-300 ${getIconColor('name')}`}
                      />
                    </div>
                    <input
                      type="text"
                      name="name"
                      placeholder="Nombre completo"
                      value={formData.name || ''}
                      onChange={handleInputChange}
                      onFocus={() => setFocusedField('name')}
                      onBlur={() => setFocusedField(null)}
                      className={`w-full pl-12 pr-4 py-3 rounded-lg border-2 transition-all duration-300 focus:outline-none ${getFieldBorderClass('name', !!errors.name)}`}
                    />
                  </div>
                  {errors.name && (
                    <p className="mt-2 text-sm text-red-600 dark:text-red-400 animate-slide-in-down">
                      {errors.name}
                    </p>
                  )}
                </div>
              )}

              {/* Campo de email */}
              <div
                className="animate-slide-in-up"
                style={{ animationDelay: mode === 'signup' ? '0.3s' : '0.2s' }}
              >
                <div
                  className={`relative group ${
                    focusedField === 'email' ? 'animate-input-focus' : ''
                  }`}
                >
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <Mail
                      className={`w-5 h-5 transition-colors duration-300 ${getIconColor('email')}`}
                    />
                  </div>
                  <input
                    type="email"
                    name="email"
                    placeholder="correo@ejemplo.com"
                    value={formData.email}
                    onChange={handleInputChange}
                    onFocus={() => setFocusedField('email')}
                    onBlur={() => setFocusedField(null)}
                    className={`w-full pl-12 pr-4 py-3 rounded-lg border-2 transition-all duration-300 focus:outline-none ${getFieldBorderClass('email', !!errors.email)}`}
                  />
                </div>
                {errors.email && (
                  <p className="mt-2 text-sm text-red-600 dark:text-red-400 animate-slide-in-down">
                    {errors.email}
                  </p>
                )}
              </div>

              {/* Campo de contraseña */}
              <div
                className="animate-slide-in-up"
                style={{ animationDelay: mode === 'signup' ? '0.4s' : '0.3s' }}
              >
                <div
                  className={`relative group ${
                    focusedField === 'password' ? 'animate-input-focus' : ''
                  }`}
                >
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <Lock
                      className={`w-5 h-5 transition-colors duration-300 ${getIconColor('password')}`}
                    />
                  </div>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    name="password"
                    placeholder="Contraseña"
                    value={formData.password}
                    onChange={handleInputChange}
                    onFocus={() => setFocusedField('password')}
                    onBlur={() => setFocusedField(null)}
                    className={`w-full pl-12 pr-12 py-3 rounded-lg border-2 transition-all duration-300 focus:outline-none ${getFieldBorderClass('password', !!errors.password)}`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-400 transition-colors"
                  >
                    {showPassword ? (
                      <EyeOff className="w-5 h-5" />
                    ) : (
                      <Eye className="w-5 h-5" />
                    )}
                  </button>
                </div>
                {errors.password && (
                  <p className="mt-2 text-sm text-red-600 dark:text-red-400 animate-slide-in-down">
                    {errors.password}
                  </p>
                )}
              </div>

              {/* Campo de confirmar contraseña (solo para signup) */}
              {mode === 'signup' && (
                <div
                  className="animate-slide-in-up"
                  style={{ animationDelay: '0.5s' }}
                >
                  <div
                    className={`relative group ${
                      focusedField === 'confirmPassword' ? 'animate-input-focus' : ''
                    }`}
                  >
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <Lock
                        className={`w-5 h-5 transition-colors duration-300 ${getIconColor('confirmPassword')}`}
                      />
                    </div>
                    <input
                      type={showConfirmPassword ? 'text' : 'password'}
                      name="confirmPassword"
                      placeholder="Confirmar contraseña"
                      value={formData.confirmPassword || ''}
                      onChange={handleInputChange}
                      onFocus={() => setFocusedField('confirmPassword')}
                      onBlur={() => setFocusedField(null)}
                      className={`w-full pl-12 pr-12 py-3 rounded-lg border-2 transition-all duration-300 focus:outline-none ${getFieldBorderClass('confirmPassword', !!errors.confirmPassword)}`}
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      className="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-400 transition-colors"
                    >
                      {showConfirmPassword ? (
                        <EyeOff className="w-5 h-5" />
                      ) : (
                        <Eye className="w-5 h-5" />
                      )}
                    </button>
                  </div>
                  {errors.confirmPassword && (
                    <p className="mt-2 text-sm text-red-600 dark:text-red-400 animate-slide-in-down">
                      {errors.confirmPassword}
                    </p>
                  )}
                </div>
              )}

              {/* Botón de envío */}
              <button
                type="submit"
                className="w-full mt-8 bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-700 dark:to-indigo-700 hover:from-blue-700 hover:to-indigo-700 dark:hover:from-blue-600 dark:hover:to-indigo-600 text-white font-semibold py-3 rounded-lg transition-all duration-300 transform hover:scale-105 active:scale-95 flex items-center justify-center gap-2 shadow-lg hover:shadow-xl animate-slide-in-up"
                style={{ animationDelay: mode === 'signup' ? '0.6s' : '0.4s' }}
              >
                {mode === 'login' ? 'Iniciar Sesión' : 'Crear Cuenta'}
                <ArrowRight className="w-5 h-5" />
              </button>
            </form>

            {/* Enlace para cambiar modo */}
            <div className="mt-6 text-center animate-slide-in-up" style={{ animationDelay: mode === 'signup' ? '0.7s' : '0.5s' }}>
              <p className="text-gray-600 dark:text-gray-400 text-sm">
                {mode === 'login' ? 'No tienes cuenta? ' : 'Ya tienes cuenta? '}
                <button
                  onClick={() => handleModeSwitch(mode === 'login' ? 'signup' : 'login')}
                  className="text-blue-600 dark:text-blue-400 font-semibold hover:underline transition-colors"
                >
                  {mode === 'login' ? 'Regístrate aquí' : 'Inicia sesión aquí'}
                </button>
              </p>
            </div>
          </div>
        </div>

        {/* Pie de página */}
        <div className="mt-8 text-center text-gray-600 dark:text-gray-400 text-sm animate-fade-in" style={{ animationDelay: '0.8s' }}>
          <p>© 2025 IngeneoTechs</p>
        </div>
      </div>
    </div>
  );
}
