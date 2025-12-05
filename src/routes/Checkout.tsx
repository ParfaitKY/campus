import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDocuments } from '../context/DocumentsContext';
import { Lock, CheckCircle, Smartphone, CreditCard } from 'lucide-react';

export const Checkout: React.FC = () => {
  const { subscribe } = useDocuments();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<'mobile_money' | 'card'>('mobile_money');
  const [selectedProvider, setSelectedProvider] = useState<string | null>(null);

  const handlePayment = (e: React.FormEvent) => {
    e.preventDefault();
    if (paymentMethod === 'mobile_money' && !selectedProvider) {
      alert('Veuillez choisir un opérateur (Orange, MTN, Moov ou Wave)');
      return;
    }
    setLoading(true);

    // Simulate payment processing
    setTimeout(() => {
      subscribe();
      setLoading(false);
      navigate('/buy'); // Rediriger vers le catalogue après abonnement
    }, 2000);
  };

  return (
    <div className="container mx-auto flex max-w-4xl flex-col gap-8 py-12 px-4 md:flex-row">
      <div className="flex-1 rounded-xl bg-gradient-to-br from-blue-900 to-slate-900 p-8 text-white shadow-xl">
        <h2 className="mb-6 text-2xl font-bold">Votre Abonnement Premium</h2>
        <div className="mb-8 space-y-4">
          <div className="flex items-start gap-3">
            <CheckCircle className="mt-1 text-yellow-400 shrink-0" size={20} />
            <div>
              <h3 className="font-bold">Accès illimité</h3>
              <p className="text-sm text-blue-200">Téléchargez tous les documents (thèses, mémoires, articles)</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <CheckCircle className="mt-1 text-yellow-400 shrink-0" size={20} />
            <div>
              <h3 className="font-bold">Mises à jour incluses</h3>
              <p className="text-sm text-blue-200">Accès aux nouveaux documents ajoutés chaque semaine</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <CheckCircle className="mt-1 text-yellow-400 shrink-0" size={20} />
            <div>
              <h3 className="font-bold">Support prioritaire</h3>
              <p className="text-sm text-blue-200">Assistance dédiée pour vos recherches</p>
            </div>
          </div>
        </div>
        
        <div className="mt-auto border-t border-white/10 pt-6">
          <div className="flex items-end justify-between">
            <span className="text-lg text-blue-200">Total annuel</span>
            <span className="text-4xl font-bold text-yellow-400">10 000 FCFA</span>
          </div>
          <p className="mt-2 text-xs text-blue-300">Renouvellement automatique • Annulable à tout moment</p>
        </div>
      </div>

      <div className="animate-slide-in-right flex-1 rounded-xl bg-white p-8 shadow-lg border border-slate-100">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-slate-800">Paiement sécurisé</h2>
          <Lock className="text-green-600" size={24} />
        </div>

        {/* Payment Method Selection */}
        <div className="mb-6 grid grid-cols-2 gap-4">
          <button
            type="button"
            onClick={() => setPaymentMethod('mobile_money')}
            className={`flex flex-col items-center justify-center gap-2 rounded-lg border p-4 transition ${
              paymentMethod === 'mobile_money'
                ? 'border-blue-600 bg-blue-50 text-blue-700'
                : 'border-gray-200 bg-white text-gray-600 hover:bg-gray-50'
            }`}
          >
            <Smartphone size={24} />
            <span className="text-sm font-bold">Mobile Money</span>
          </button>
          <button
            type="button"
            onClick={() => setPaymentMethod('card')}
            className={`flex flex-col items-center justify-center gap-2 rounded-lg border p-4 transition ${
              paymentMethod === 'card'
                ? 'border-blue-600 bg-blue-50 text-blue-700'
                : 'border-gray-200 bg-white text-gray-600 hover:bg-gray-50'
            }`}
          >
            <CreditCard size={24} />
            <span className="text-sm font-bold">Carte Bancaire</span>
          </button>
        </div>
        
        <form onSubmit={handlePayment} className="space-y-5">
          {paymentMethod === 'mobile_money' ? (
            <>
              <div className="mb-2 block text-sm font-semibold text-slate-700">Choisissez votre opérateur</div>
              <div className="grid grid-cols-4 gap-2 mb-4">
                <button
                  type="button"
                  onClick={() => setSelectedProvider('orange')}
                  className={`flex items-center justify-center rounded-md border p-1 h-14 overflow-hidden bg-white transition ${
                    selectedProvider === 'orange' ? 'border-blue-600 ring-2 ring-blue-100' : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <img src="https://th.bing.com/th/id/OIP.I7WUC2ZbxFTD_5rtMVXjDwHaHa?w=151&h=180&c=7&r=0&o=7&cb=ucfimg2&dpr=1.3&pid=1.7&rm=3&ucfimg=1" alt="Orange" className="h-full w-full object-contain" />
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedProvider('mtn')}
                  className={`flex items-center justify-center rounded-md border p-1 h-14 overflow-hidden bg-white transition ${
                    selectedProvider === 'mtn' ? 'border-blue-600 ring-2 ring-blue-100' : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/9/93/New-mtn-logo.jpg/800px-New-mtn-logo.jpg" alt="MTN" className="h-full w-full object-contain" />
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedProvider('moov')}
                  className={`flex items-center justify-center rounded-md border p-1 h-14 overflow-hidden bg-white transition ${
                    selectedProvider === 'moov' ? 'border-blue-600 ring-2 ring-blue-100' : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <img src="https://th.bing.com/th/id/OIP.rYrKo_NpIBXbuWLteXHKXgHaD_?w=310&h=180&c=7&r=0&o=7&cb=ucfimg2&dpr=1.3&pid=1.7&rm=3&ucfimg=1" alt="Moov" className="h-full w-full object-contain" />
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedProvider('wave')}
                  className={`flex items-center justify-center rounded-md border p-1 h-14 overflow-hidden bg-white transition ${
                    selectedProvider === 'wave' ? 'border-blue-600 ring-2 ring-blue-100' : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <img src="data:image/webp;base64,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" alt="Wave" className="h-full w-full object-contain" />
                </button>
              </div>
              
              {selectedProvider && (
                <div className="animate-in fade-in slide-in-from-top-2">
                  <label className="mb-1.5 block text-sm font-semibold text-slate-700">
                    Numéro {selectedProvider.charAt(0).toUpperCase() + selectedProvider.slice(1)} Money
                  </label>
                  <div className="relative">
                    <input required type="tel" className="w-full rounded-lg border border-slate-300 bg-slate-50 p-3 pl-16 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition" placeholder="07 07 07 07 07" />
                    <span className="absolute left-4 top-3.5 text-slate-500 font-medium">+225</span>
                  </div>
                </div>
              )}
            </>
          ) : (
            <>
              <div>
                <label className="mb-1.5 block text-sm font-semibold text-slate-700">Nom sur la carte</label>
                <input required type="text" className="w-full rounded-lg border border-slate-300 bg-slate-50 p-3 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition" placeholder="Jean Dupont" />
              </div>
              
              <div>
                <label className="mb-1.5 block text-sm font-semibold text-slate-700">Numéro de carte</label>
                <div className="relative">
                  <input required type="text" className="w-full rounded-lg border border-slate-300 bg-slate-50 p-3 pl-12 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition" placeholder="0000 0000 0000 0000" />
                  <CreditCard className="absolute left-4 top-3.5 text-slate-400" size={20} />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="mb-1.5 block text-sm font-semibold text-slate-700">Expiration</label>
                  <input required type="text" className="w-full rounded-lg border border-slate-300 bg-slate-50 p-3 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition" placeholder="MM/AA" />
                </div>
                <div>
                  <label className="mb-1.5 block text-sm font-semibold text-slate-700">CVC</label>
                  <input required type="text" className="w-full rounded-lg border border-slate-300 bg-slate-50 p-3 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition" placeholder="123" />
                </div>
              </div>
            </>
          )}

          <button
            type="submit"
            disabled={loading}
            className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 py-4 font-bold text-white shadow-lg transition hover:bg-blue-700 hover:shadow-blue-500/30 active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed"
          >
            {loading ? 'Validation en cours...' : 'Payer 10 000 FCFA'}
            {!loading && <Lock size={18} />}
          </button>
          
          <p className="text-center text-xs text-slate-500 mt-4">
            Paiement sécurisé par SSL. Vos données sont chiffrées.
          </p>
        </form>
      </div>
    </div>
  );
};
