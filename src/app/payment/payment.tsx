'use client';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import React, { useContext, useEffect, useRef, useState } from 'react';
import { createCashOrder } from './order.action';
import { getUserCart } from '../_services/cart.services';
import { toast } from 'sonner';

export default function Payment() {


  const cityInput = useRef<HTMLInputElement>(null);
  const phoneInput = useRef<HTMLInputElement>(null);
  const detailsInput = useRef<HTMLInputElement>(null);

  const [cartId, setCartId] = useState<null | string>(null);

  async function handleGettingUserCart() {
    const res = await getUserCart();
    setCartId(res.data._id); 
  }

  useEffect(() => {
    handleGettingUserCart();
  }, []);

  async function makeCashOrder() {
    const address = {
      details: detailsInput.current?.value || '',
      phone: phoneInput.current?.value || '',
      city: cityInput.current?.value || '',
    };

    const isSuccessed = await createCashOrder(cartId || '', address);

    if (isSuccessed) {
      toast.success('Order Created Successfully');
    } else {
      toast.error('Error Occurred');
    }
  }

  function makeOnlineOrder(){

  }

  return (
    <div className="w-1/2 mx-auto space-y-4">
      <div>
        <label>City</label>
        <Input ref={cityInput} />
      </div>

      <div>
        <label>Phone</label>
        <Input type="tel" ref={phoneInput} />
      </div>

      <div>
        <label>Details</label>
        <Input ref={detailsInput} />
      </div>

      <Button onClick={makeCashOrder}>Make Cash Order</Button>
      <Button onClick={makeOnlineOrder}>Make Online Order</Button>
    </div>
  );
}
