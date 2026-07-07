import React, { useState } from 'react';
import { Copy, Check, Gift, QrCode } from 'lucide-react';

interface GiftSectionProps {
  gifts: {
    intro: string;
    message: string;
    bank: string;
    accountType: string;
    accountNumber: string;
    holder: string;
    rut: string;
    email: string;
  };
}

export default function GiftSection({ gifts }: GiftSectionProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    const textToCopy = `Datos para Transferencia - Matrimonio Mario & Lidia
Banco: ${gifts.bank}
Tipo de Cuenta: ${gifts.accountType}
Número de Cuenta: ${gifts.accountNumber}
Titular: ${gifts.holder}
RUT: ${gifts.rut}
Email: ${gifts.email}`;

    navigator.clipboard.writeText(textToCopy)
      .then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 2500);
      })
      .catch((err) => {
        console.error("Error al copiar datos: ", err);
      });
  };

  return (
    <div className="w-full px-4 max-w-sm mx-auto">
      <div className="bg-brand-warm-white/95 rounded-2xl p-4 border border-brand-gold/25 shadow-sm text-center relative overflow-hidden">
        {/* Delicate corner floral frame markers */}
        <div className="absolute top-0 right-0 w-8 h-8 border-t border-r border-brand-gold/25 rounded-tr-xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-8 h-8 border-b border-l border-brand-gold/25 rounded-bl-xl pointer-events-none" />

        <div className="w-8 h-8 bg-brand-sage/10 rounded-full flex items-center justify-center mx-auto mb-2 text-brand-forest">
          <Gift className="w-4 h-4 text-brand-gold" />
        </div>

        <p className="text-xs font-serif text-brand-text-muted leading-relaxed mb-3 px-1">
          {gifts.message}
        </p>

        {/* Bank Information Details */}
        <div className="bg-brand-bg-primary/55 rounded-xl p-3 text-left border border-brand-gold/15 mb-3 text-[11px] space-y-1 font-serif text-brand-text-dark">
          <div className="flex justify-between py-0.5 border-b border-brand-gold/10">
            <span className="font-semibold text-brand-text-muted">Banco:</span>
            <span>{gifts.bank}</span>
          </div>
          <div className="flex justify-between py-0.5 border-b border-brand-gold/10">
            <span className="font-semibold text-brand-text-muted">Tipo de Cuenta:</span>
            <span>{gifts.accountType}</span>
          </div>
          <div className="flex justify-between py-0.5 border-b border-brand-gold/10">
            <span className="font-semibold text-brand-text-muted">Nº de Cuenta:</span>
            <span className="font-sans font-medium">{gifts.accountNumber}</span>
          </div>
          <div className="flex justify-between py-0.5 border-b border-brand-gold/10">
            <span className="font-semibold text-brand-text-muted">Titular:</span>
            <span>{gifts.holder}</span>
          </div>
          <div className="flex justify-between py-0.5 border-b border-brand-gold/10">
            <span className="font-semibold text-brand-text-muted">RUT:</span>
            <span className="font-sans font-medium">{gifts.rut}</span>
          </div>
          <div className="flex justify-between py-0.5">
            <span className="font-semibold text-brand-text-muted">Email:</span>
            <span className="font-sans font-medium">{gifts.email}</span>
          </div>
        </div>

        {/* Copy Button */}
        <button
          id="copy-bank-details"
          onClick={handleCopy}
          className={`w-full py-2.5 px-4 rounded-full flex items-center justify-center gap-2 text-[11px] font-sans font-medium transition-all duration-300 cursor-pointer shadow-sm active:scale-98 ${
            copied
              ? 'bg-brand-forest text-brand-warm-white'
              : 'bg-brand-sage text-brand-warm-white hover:bg-brand-forest'
          }`}
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5 animate-scale" />
              <span>¡Datos Copiados!</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5" />
              <span>Copiar datos para transferencia</span>
            </>
          )}
        </button>

        {/* Decorative QR Code Segment */}
        <div className="mt-3 pt-2.5 border-t border-brand-gold/15 flex items-center justify-center gap-3">
          <div className="p-1 bg-brand-warm-white border border-brand-gold/20 rounded-lg shadow-inner">
            <div className="w-10 h-10 flex items-center justify-center bg-brand-bg-primary/50 border border-dashed border-brand-gold/30 rounded">
              <QrCode className="w-7 h-7 text-brand-gold animate-pulse" />
            </div>
          </div>
          <p className="text-[10px] text-brand-text-muted italic font-serif text-left leading-tight">
            Escanea o usa los datos para transferir.<br />¡Muchas gracias!
          </p>
        </div>
      </div>
    </div>
  );
}
