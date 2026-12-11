import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { toast } from 'sonner';
import { HeartPulse, ShieldCheck, Clock, PackageCheck, Eye, EyeOff } from 'lucide-react';
import Modal from '@/components/ui/Modal';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';
import { useAppStore } from '@/store/authStore';
import { authService } from '@/services/auth.service';
import { MESSAGES } from '@/constants/messages';
import { DEMO_ACCOUNTS, ROLE_LABELS } from '@/store/authStore';
import { getHomeRouteForRole } from '@/constants/routes';

const loginSchema = z.object({
  email: z.string().min(1, 'Email is required').email('Enter a valid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

const registerSchema = z.object({
  fullName: z.string().min(2, 'Full name is required'),
  mobile: z.string().regex(/^[6-9]\d{9}$/, 'Enter a valid 10-digit mobile number'),
  email: z.string().min(1, 'Email is required').email('Enter a valid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  role: z.enum(['customer', 'pharmacy', 'rider']),
});

const TRUST_ITEMS = [
  { icon: ShieldCheck, text: '100% verified local pharmacies' },
  { icon: PackageCheck, text: 'Genuine medicines, sourced direct' },
  { icon: Clock, text: 'Delivery in 30-60 minutes' },
];

function PasswordInput({ registerRef, error, label, placeholder }) {
  const [show, setShow] = useState(false);
  return (
    <div className="relative">
      <Input label={label} type={show ? 'text' : 'password'} placeholder={placeholder} error={error} {...registerRef} />
      <button
        type="button"
        onClick={() => setShow((v) => !v)}
        aria-label={show ? 'Hide password' : 'Show password'}
        className="absolute right-3 top-[38px] text-subtle hover:text-body"
      >
        {show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
      </button>
    </div>
  );
}

function LoginForm() {
  const navigate = useNavigate();
  const closeAuthModal = useAppStore((s) => s.closeAuthModal);
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: '', password: '' },
  });

  const handleSuccess = (user) => {
    toast.success(MESSAGES.LOGIN_SUCCESS, { description: `Signed in as ${ROLE_LABELS[user.role]}` });
    closeAuthModal();
    if (user.role !== 'customer') {
      navigate(getHomeRouteForRole(user.role), { replace: true });
    }
  };

  const onSubmit = async (values) => {
    try {
      const user = await authService.login(values);
      handleSuccess(user);
    } catch (err) {
      toast.error(err.message);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
      <Input label="Email address" type="email" placeholder="you@example.com" error={errors.email?.message} {...register('email')} />
      <PasswordInput label="Password" placeholder="Your password" registerRef={register('password')} error={errors.password?.message} />
      <Button type="submit" loading={isSubmitting} className="w-full" size="lg">Sign In</Button>

      <div className="rounded-xl bg-slate-50 p-3.5 text-xs">
        <p className="mb-2 font-semibold text-body">Demo accounts (password: demo1234)</p>
        <div className="space-y-1.5">
          {Object.entries(DEMO_ACCOUNTS).map(([key, acc]) => (
            <button
              key={key}
              type="button"
              onClick={() => authService.login({ email: acc.email, password: acc.password }).then(handleSuccess).catch((err) => toast.error(err.message))}
              className="flex w-full items-center justify-between rounded-lg bg-white px-3 py-2 text-left transition hover:ring-1 hover:ring-primary-600/30"
            >
              <span className="font-medium text-body">{ROLE_LABELS[acc.role]}</span>
              <span className="text-subtle">{acc.email}</span>
            </button>
          ))}
        </div>
      </div>
    </form>
  );
}

function RegisterForm() {
  const navigate = useNavigate();
  const closeAuthModal = useAppStore((s) => s.closeAuthModal);
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({
    resolver: zodResolver(registerSchema),
    defaultValues: { role: 'customer', fullName: '', mobile: '', email: '', password: '' },
  });

  const onSubmit = async (values) => {
    try {
      const user = await authService.register(values);
      toast.success(MESSAGES.REGISTER_SUCCESS);
      closeAuthModal();
      if (user.role !== 'customer') {
        navigate(getHomeRouteForRole(user.role), { replace: true });
      }
    } catch (err) {
      toast.error(err.message);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
      <Input label="Full name" placeholder="Your full name" error={errors.fullName?.message} {...register('fullName')} />
      <Input label="Mobile number" type="tel" placeholder="10-digit mobile number" error={errors.mobile?.message} {...register('mobile')} />
      <Input label="Email address" type="email" placeholder="you@example.com" error={errors.email?.message} {...register('email')} />
      <PasswordInput label="Password" placeholder="Minimum 6 characters" registerRef={register('password')} error={errors.password?.message} />

      <div>
        <span className="label-base">I am registering as</span>
        <div className="grid grid-cols-3 gap-2">
          {['customer', 'pharmacy', 'rider'].map((role) => (
            <label key={role} className="cursor-pointer">
              <input type="radio" value={role} className="peer sr-only" {...register('role')} />
              <span className="flex items-center justify-center rounded-xl border border-hairline bg-white px-2 py-2.5 text-xs font-semibold text-body transition peer-checked:border-primary-600 peer-checked:bg-primary-50 peer-checked:text-primary-600">
                {ROLE_LABELS[role].replace(' Partner', '')}
              </span>
            </label>
          ))}
        </div>
      </div>

      <Button type="submit" loading={isSubmitting} className="w-full" size="lg">Create Account</Button>
      <p className="text-center text-[11px] leading-relaxed text-subtle">
        This is a demo experience. No real OTP, email verification or backend authentication is performed.
      </p>
    </form>
  );
}

export default function AuthModal() {
  const authModalMode = useAppStore((s) => s.authModalMode);
  const openAuthModal = useAppStore((s) => s.openAuthModal);
  const closeAuthModal = useAppStore((s) => s.closeAuthModal);
  const isOpen = authModalMode !== null;
  const isRegister = authModalMode === 'register';

  return (
    <Modal isOpen={isOpen} onClose={closeAuthModal} size="xl" hideClose className="!p-0">
      <div className="grid md:grid-cols-2">
        <div className="relative hidden flex-col justify-between overflow-hidden bg-navy-900 p-8 md:flex">
          <div>
            <div className="mb-8 flex items-center gap-2">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary-600 text-white">
                <HeartPulse className="h-5 w-5" />
              </span>
              <span className="text-xl font-extrabold tracking-tight text-white">
                Meds<span className="text-primary-400">Seva</span>
              </span>
            </div>
            <h2 className="mb-3 text-2xl font-extrabold leading-snug text-white">
              Healthcare at Your Doorstep.
            </h2>
            <p className="text-sm leading-relaxed text-slate-400">
              Order genuine medicines from verified pharmacies near you in Nagpur. One hour, one promise, better care.
            </p>
          </div>
          <ul className="space-y-3.5">
            {TRUST_ITEMS.map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-center gap-3 text-sm text-slate-300">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/10">
                  <Icon className="h-4 w-4 text-primary-400" />
                </span>
                {text}
              </li>
            ))}
          </ul>
          <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-primary-600/20 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-16 -left-16 h-48 w-48 rounded-full bg-primary-600/10 blur-3xl" />
        </div>

        <div className="p-6 sm:p-8">
          <div className="mb-6 flex rounded-xl bg-slate-100 p-1">
            {['login', 'register'].map((mode) => (
              <button
                key={mode}
                onClick={() => openAuthModal(mode)}
                className={`h-9 flex-1 rounded-lg text-sm font-semibold transition ${authModalMode === mode ? 'bg-white text-body shadow-sm' : 'text-subtle hover:text-body'}`}
              >
                {mode === 'login' ? 'Sign In' : 'Register'}
              </button>
            ))}
          </div>
          <h3 className="mb-1 text-xl font-extrabold text-body">{isRegister ? 'Create your account' : 'Welcome back'}</h3>
          <p className="mb-6 text-sm text-subtle">
            {isRegister ? 'Join MedsSeva in under a minute.' : 'Sign in to continue your order.'}
          </p>
          {isRegister ? <RegisterForm /> : <LoginForm />}
        </div>
      </div>
    </Modal>
  );
}
