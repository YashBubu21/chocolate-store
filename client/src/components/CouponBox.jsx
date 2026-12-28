import { useState } from 'react';
import { useCart } from '../context/CartContext';

// No <form> here on purpose: Checkout is already one big form, and nested forms break.
export default function CouponBox() {
  const { coupon, setCoupon } = useCart();
  const [code, setCode] = useState('');
  const apply = () => { if (code.trim()) { setCoupon(code.trim().toUpperCase()); setCode(''); } };
  return (
    <div className="mt-5">
      <span className="label">Coupon code</span>
      {coupon ? (
        <div className="flex items-center justify-between rounded-lg bg-green-50 px-3 py-2 text-sm text-green-800">
          <span>🎟 {coupon} applied</span>
          <button type="button" onClick={() => setCoupon('')} className="text-xs underline">Remove</button>
        </div>
      ) : (
        <div className="flex gap-2">
          <input className="input uppercase" value={code} onChange={(e) => setCode(e.target.value)} onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); apply(); } }} placeholder="WELCOME10" />
          <button type="button" onClick={apply} className="btn-outline btn-sm">Apply</button>
        </div>
      )}
    </div>
  );
}
