import { useEffect, useState } from 'react';
import {
  ShieldCheck, QrCode, Smartphone, CheckCircle2, XCircle, Loader2, X, Lock,
} from 'lucide-react';
import { formatCurrency } from '@/common/utils';

const UPI_APPS = [
  { id: 'gpay', name: 'Google Pay', short: 'GPay', color: '#1A73E8' },
  { id: 'phonepe', name: 'PhonePe', short: 'Pe', color: '#5F259F' },
  { id: 'paytm', name: 'Paytm', short: 'Paytm', color: '#00BAF2' },
  { id: 'bhim', name: 'BHIM UPI', short: 'BHIM', color: '#F97316' },
];

function DummyQrSvg() {
  return (
    <svg viewBox="0 0 120 120" className="h-32 w-32 rounded-lg border border-hairline bg-white p-2" aria-hidden="true">
      <rect x="8" y="8" width="28" height="28" rx="4" fill="none" stroke="#0B2C5D" strokeWidth="5" />
      <rect x="16" y="16" width="12" height="12" rx="1.5" fill="#0B2C5D" />
      <rect x="84" y="8" width="28" height="28" rx="4" fill="none" stroke="#0B2C5D" strokeWidth="5" />
      <rect x="92" y="16" width="12" height="12" rx="1.5" fill="#0B2C5D" />
      <rect x="8" y="84" width="28" height="28" rx="4" fill="none" stroke="#0B2C5D" strokeWidth="5" />
      <rect x="16" y="92" width="12" height="12" rx="1.5" fill="#0B2C5D" />
      <rect x="46" y="12" width="8" height="8" fill="#0B2C5D" />
      <rect x="62" y="12" width="12" height="8" fill="#0B2C5D" />
      <rect x="46" y="28" width="14" height="8" fill="#0B2C5D" />
      <rect x="68" y="28" width="8" height="12" fill="#0B2C5D" />
      <rect x="12" y="48" width="12" height="8" fill="#0B2C5D" />
      <rect x="30" y="48" width="8" height="14" fill="#0B2C5D" />
      <rect x="46" y="46" width="28" height="28" rx="5" fill="#16A34A" />
      <path d="M56 54h8v4h4v8h-4v4h-8v-4h-4v-8h4v-4z" fill="#fff" />
      <rect x="84" y="48" width="10" height="8" fill="#0B2C5D" />
      <rect x="100" y="48" width="10" height="16" fill="#0B2C5D" />
      <rect x="84" y="64" width="10" height="10" fill="#0B2C5D" />
      <rect x="12" y="66" width="12" height="8" fill="#0B2C5D" />
      <rect x="46" y="84" width="10" height="10" fill="#0B2C5D" />
      <rect x="64" y="84" width="12" height="8" fill="#0B2C5D" />
      <rect x="84" y="84" width="12" height="12" fill="#0B2C5D" />
      <rect x="102" y="84" width="8" height="26" fill="#0B2C5D" />
      <rect x="46" y="100" width="20" height="10" fill="#0B2C5D" />
      <rect x="74" y="102" width="18" height="8" fill="#0B2C5D" />
    </svg>
  );
}

export default function UpiPaymentModal({
  isOpen,
  amount,
  userEmail,
  userMobile,
  onClose,
  onSuccess,
}) {
  const [tab, setTab] = useState('qr'); // 'qr' | 'upi_id'
  const [selectedApp, setSelectedApp] = useState('gpay');
  const [upiId, setUpiId] = useState('success@razorpay');
  const [status, setStatus] = useState('idle'); // 'idle' | 'processing' | 'success' | 'failed'
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    if (!isOpen) return undefined;
    setStatus('idle');
    setErrorMsg('');
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const runPayment = (outcome) => {
    if (tab === 'upi_id' && !/^[\w.-]+@[\w.-]+$/.test(upiId.trim())) {
      setErrorMsg('Enter a valid UPI ID (e.g. success@razorpay or name@okaxis).');
      return;
    }

    setErrorMsg('');
    setStatus('processing');

    setTimeout(() => {
      if (outcome === 'fail' || upiId.trim().toLowerCase().startsWith('fail@')) {
        setStatus('failed');
        setErrorMsg('Payment declined by test UPI gateway. You can retry or test a successful payment.');
        return;
      }

      const paymentId = `pay_test_${Date.now().toString(36).toUpperCase()}`;
      setStatus('success');

      setTimeout(() => {
        onSuccess({
          paymentId,
          upiId: tab === 'upi_id' ? upiId.trim() : `${selectedApp}@upi`,
          method: 'UPI',
          status: 'PAID',
          paidAt: new Date().toISOString(),
        });
      }, 700);
    }, 1000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-label="UPI Test Payment">
      <div className="absolute inset-0 bg-navy-900/70 backdrop-blur-[2px] animate-fade-in" onClick={() => status !== 'processing' && onClose()} />

      <div className="relative w-full max-w-[420px] overflow-hidden rounded-2xl bg-white shadow-drawer animate-scale-in">
        {/* Razorpay-style Header */}
        <div className="bg-[#0B2C5D] px-5 py-4 text-white">
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-primary-600 shadow-soft">
                <svg viewBox="0 0 36 36" className="h-7 w-7" aria-hidden="true">
                  <rect width="36" height="36" rx="9" fill="#16A34A" />
                  <path d="M15 8h6v7h7v6h-7v7h-6v-7H8v-6h7V8z" fill="#fff" />
                </svg>
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-base font-extrabold tracking-tight">MedsSeva</span>
                  <span className="rounded bg-amber-400 px-1.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wide text-navy-900">
                    Test Mode
                  </span>
                </div>
                <p className="mt-0.5 text-xs text-slate-300">
                  {userMobile ? `+91 ${userMobile}` : userEmail || 'Razorpay-style Test UPI'}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              disabled={status === 'processing' || status === 'success'}
              aria-label="Close payment dialog"
              className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20 disabled:opacity-40"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-4 flex items-baseline justify-between border-t border-white/15 pt-3">
            <span className="text-xs font-medium text-slate-300">Payable Amount</span>
            <span className="text-xl font-extrabold">{formatCurrency(amount)}</span>
          </div>
        </div>

        {/* Body */}
        <div className="p-5">
          {status === 'processing' ? (
            <div className="flex flex-col items-center justify-center py-10 text-center">
              <Loader2 className="mb-4 h-11 w-11 animate-spin text-[#1D4ED8]" />
              <p className="text-base font-bold text-navy-900">Waiting for UPI confirmation…</p>
              <p className="mt-1 text-xs text-subtle">Verifying test payment with your UPI app</p>
            </div>
          ) : status === 'success' ? (
            <div className="flex flex-col items-center justify-center py-10 text-center">
              <span className="mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-primary-50 text-primary-600">
                <CheckCircle2 className="h-9 w-9" />
              </span>
              <p className="text-lg font-extrabold text-navy-900">Payment Successful</p>
              <p className="mt-1 text-xs text-subtle">Confirming your MedsSeva order…</p>
            </div>
          ) : (
            <>
              <div className="mb-4 flex rounded-xl bg-slate-100 p-1">
                <button
                  type="button"
                  onClick={() => { setTab('qr'); setErrorMsg(''); }}
                  className={`flex flex-1 items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-bold transition ${
                    tab === 'qr' ? 'bg-white text-navy-900 shadow-sm' : 'text-subtle hover:text-body'
                  }`}
                >
                  <QrCode className="h-3.5 w-3.5" /> UPI QR / App
                </button>
                <button
                  type="button"
                  onClick={() => { setTab('upi_id'); setErrorMsg(''); }}
                  className={`flex flex-1 items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-bold transition ${
                    tab === 'upi_id' ? 'bg-white text-navy-900 shadow-sm' : 'text-subtle hover:text-body'
                  }`}
                >
                  <Smartphone className="h-3.5 w-3.5" /> Enter UPI ID
                </button>
              </div>

              {tab === 'qr' ? (
                <div className="rounded-2xl border border-hairline bg-surface p-4">
                  <div className="flex items-center gap-4">
                    <DummyQrSvg />
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-bold uppercase tracking-wide text-subtle">Scan &amp; Pay</p>
                      <p className="mt-1 text-xs leading-relaxed text-body">
                        Scan with any UPI app or choose an app below to simulate instant test payment.
                      </p>
                      <div className="mt-3 grid grid-cols-2 gap-1.5">
                        {UPI_APPS.map((app) => (
                          <button
                            key={app.id}
                            type="button"
                            onClick={() => setSelectedApp(app.id)}
                            className={`rounded-lg border px-2 py-1.5 text-[11px] font-bold transition ${
                              selectedApp === app.id
                                ? 'border-[#1D4ED8] bg-blue-50 text-[#1D4ED8]'
                                : 'border-hairline bg-white text-body hover:border-slate-300'
                            }`}
                          >
                            {app.short}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="rounded-2xl border border-hairline bg-surface p-4">
                  <label htmlFor="test-upi-id" className="label-base text-xs">
                    UPI ID / VPA
                  </label>
                  <input
                    id="test-upi-id"
                    value={upiId}
                    onChange={(e) => setUpiId(e.target.value)}
                    placeholder="success@razorpay"
                    className="input-base bg-white"
                  />
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {['success@razorpay', 'customer@okaxis', 'fail@razorpay'].map((sample) => (
                      <button
                        key={sample}
                        type="button"
                        onClick={() => setUpiId(sample)}
                        className="rounded-md border border-hairline bg-white px-2 py-1 text-[11px] font-medium text-subtle hover:border-[#1D4ED8] hover:text-[#1D4ED8]"
                      >
                        {sample}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {errorMsg && (
                <div className="mt-3 flex items-start gap-2 rounded-xl border border-error-500/30 bg-error-50 px-3 py-2.5 text-xs font-medium text-error-600">
                  <XCircle className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{errorMsg}</span>
                </div>
              )}

              <div className="mt-4 space-y-2">
                <button
                  type="button"
                  onClick={() => runPayment('success')}
                  className="flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-[#1D4ED8] text-sm font-bold text-white shadow-sm transition hover:bg-[#1E40AF]"
                >
                  Pay {formatCurrency(amount)} (Test Success)
                </button>
                <button
                  type="button"
                  onClick={() => runPayment('fail')}
                  className="flex h-9 w-full items-center justify-center rounded-xl border border-hairline bg-white text-xs font-semibold text-subtle transition hover:border-error-500/40 hover:text-error-600"
                >
                  Simulate Payment Failure
                </button>
              </div>
            </>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between border-t border-hairline bg-slate-50 px-5 py-2.5 text-[11px] text-subtle">
          <span className="flex items-center gap-1 font-medium">
            <ShieldCheck className="h-3.5 w-3.5 text-primary-600" />
            Secured by Test UPI Gateway
          </span>
          <span className="flex items-center gap-1">
            <Lock className="h-3 w-3" /> Demo Mode
          </span>
        </div>
      </div>
    </div>
  );
}
