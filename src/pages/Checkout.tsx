import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { 
  ChevronLeft, 
  CreditCard, 
  Truck, 
  Shield, 
  Check,
  MapPin,
  Phone,
  User,
  Mail,
  Building,
  Package
} from 'lucide-react';
import { z } from 'zod';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import AnnouncementBar from '@/components/layout/AnnouncementBar';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { useCart } from '@/contexts/CartContext';
import { toast } from '@/hooks/use-toast';

const checkoutSchema = z.object({
  firstName: z.string().min(2, 'First name must be at least 2 characters'),
  lastName: z.string().min(2, 'Last name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  phone: z.string().regex(/^[6-9]\d{9}$/, 'Please enter a valid 10-digit phone number'),
  address: z.string().min(10, 'Please enter your complete address'),
  city: z.string().min(2, 'Please enter your city'),
  state: z.string().min(2, 'Please select your state'),
  pincode: z.string().regex(/^\d{6}$/, 'Please enter a valid 6-digit pincode'),
  paymentMethod: z.enum(['prepaid', 'cod'], {
    required_error: 'Please select a payment method',
  }),
});

type CheckoutFormData = z.infer<typeof checkoutSchema>;

const indianStates = [
  'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh',
  'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand', 'Karnataka',
  'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Manipur', 'Meghalaya', 'Mizoram',
  'Nagaland', 'Odisha', 'Punjab', 'Rajasthan', 'Sikkim', 'Tamil Nadu',
  'Telangana', 'Tripura', 'Uttar Pradesh', 'Uttarakhand', 'West Bengal',
  'Delhi', 'Jammu and Kashmir', 'Ladakh',
];

const Checkout = () => {
  const navigate = useNavigate();
  const { cartItems, cartTotal, clearCart } = useCart();
  const [isProcessing, setIsProcessing] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<CheckoutFormData>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      paymentMethod: 'cod',
    },
  });

  const selectedPayment = watch('paymentMethod');

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(price);
  };

  const shippingCost = cartTotal >= 1999 ? 0 : 99;
  const orderTotal = cartTotal + shippingCost;

  const onSubmit = async (data: CheckoutFormData) => {
    setIsProcessing(true);
    
    // Simulate order processing
    await new Promise((resolve) => setTimeout(resolve, 2000));
    
    console.log('Order Data:', { ...data, items: cartItems, total: orderTotal });
    
    clearCart();
    
    toast({
      title: "Order Placed Successfully!",
      description: "Thank you for your order. You will receive a confirmation shortly.",
    });
    
    navigate('/order-success', { 
      state: { 
        orderNumber: `LUM${Date.now().toString().slice(-8)}`,
        paymentMethod: data.paymentMethod,
        total: orderTotal,
      } 
    });
    
    setIsProcessing(false);
  };

  if (cartItems.length === 0) {
    return (
      <>
        <AnnouncementBar />
        <Navbar />
        <div className="min-h-[60vh] flex items-center justify-center pt-24">
          <div className="text-center">
            <Package className="w-16 h-16 text-muted-foreground/30 mx-auto mb-4" />
            <h1 className="font-serif text-3xl mb-4">Your Cart is Empty</h1>
            <p className="font-elegant text-muted-foreground mb-6">
              Add some beautiful pieces to your cart before checkout.
            </p>
            <Link to="/shop" className="luxury-button-primary">
              Continue Shopping
            </Link>
          </div>
        </div>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Helmet>
        <title>Checkout | Lumière - Secure Payment</title>
        <meta 
          name="description" 
          content="Complete your order securely. Multiple payment options available including Cash on Delivery." 
        />
      </Helmet>

      <main className="min-h-screen bg-secondary">
        <AnnouncementBar />
        <Navbar />

        {/* Header */}
        <section className="pt-28 pb-8">
          <div className="luxury-container">
            <Link 
              to="/shop"
              className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors font-elegant mb-6"
            >
              <ChevronLeft className="w-4 h-4" />
              Back to Shopping
            </Link>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <h1 className="font-serif text-3xl md:text-4xl">Checkout</h1>
              <div className="w-12 h-0.5 bg-gold-gradient mt-4" />
            </motion.div>
          </div>
        </section>

        {/* Checkout Content */}
        <section className="pb-16">
          <div className="luxury-container">
            <form onSubmit={handleSubmit(onSubmit)}>
              <div className="grid lg:grid-cols-3 gap-8">
                {/* Left Column - Form */}
                <div className="lg:col-span-2 space-y-8">
                  {/* Contact Information */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                    className="bg-background p-6 md:p-8"
                  >
                    <h2 className="font-serif text-xl mb-6 flex items-center gap-3">
                      <User className="w-5 h-5 text-primary" />
                      Contact Information
                    </h2>
                    
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label className="block font-elegant text-sm tracking-wider mb-2">
                          First Name *
                        </label>
                        <input
                          {...register('firstName')}
                          type="text"
                          className={`w-full px-4 py-3 border font-elegant focus:outline-none focus:border-primary transition-colors ${
                            errors.firstName ? 'border-destructive' : 'border-border'
                          }`}
                          placeholder="Enter your first name"
                        />
                        {errors.firstName && (
                          <p className="text-destructive text-sm mt-1">{errors.firstName.message}</p>
                        )}
                      </div>
                      
                      <div>
                        <label className="block font-elegant text-sm tracking-wider mb-2">
                          Last Name *
                        </label>
                        <input
                          {...register('lastName')}
                          type="text"
                          className={`w-full px-4 py-3 border font-elegant focus:outline-none focus:border-primary transition-colors ${
                            errors.lastName ? 'border-destructive' : 'border-border'
                          }`}
                          placeholder="Enter your last name"
                        />
                        {errors.lastName && (
                          <p className="text-destructive text-sm mt-1">{errors.lastName.message}</p>
                        )}
                      </div>
                      
                      <div>
                        <label className="block font-elegant text-sm tracking-wider mb-2">
                          Email Address *
                        </label>
                        <div className="relative">
                          <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                          <input
                            {...register('email')}
                            type="email"
                            className={`w-full pl-11 pr-4 py-3 border font-elegant focus:outline-none focus:border-primary transition-colors ${
                              errors.email ? 'border-destructive' : 'border-border'
                            }`}
                            placeholder="your@email.com"
                          />
                        </div>
                        {errors.email && (
                          <p className="text-destructive text-sm mt-1">{errors.email.message}</p>
                        )}
                      </div>
                      
                      <div>
                        <label className="block font-elegant text-sm tracking-wider mb-2">
                          Phone Number *
                        </label>
                        <div className="relative">
                          <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                          <input
                            {...register('phone')}
                            type="tel"
                            className={`w-full pl-11 pr-4 py-3 border font-elegant focus:outline-none focus:border-primary transition-colors ${
                              errors.phone ? 'border-destructive' : 'border-border'
                            }`}
                            placeholder="9876543210"
                          />
                        </div>
                        {errors.phone && (
                          <p className="text-destructive text-sm mt-1">{errors.phone.message}</p>
                        )}
                      </div>
                    </div>
                  </motion.div>

                  {/* Shipping Address */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="bg-background p-6 md:p-8"
                  >
                    <h2 className="font-serif text-xl mb-6 flex items-center gap-3">
                      <MapPin className="w-5 h-5 text-primary" />
                      Shipping Address
                    </h2>
                    
                    <div className="space-y-4">
                      <div>
                        <label className="block font-elegant text-sm tracking-wider mb-2">
                          Complete Address *
                        </label>
                        <textarea
                          {...register('address')}
                          rows={3}
                          className={`w-full px-4 py-3 border font-elegant focus:outline-none focus:border-primary transition-colors resize-none ${
                            errors.address ? 'border-destructive' : 'border-border'
                          }`}
                          placeholder="House/Flat No., Building Name, Street, Landmark"
                        />
                        {errors.address && (
                          <p className="text-destructive text-sm mt-1">{errors.address.message}</p>
                        )}
                      </div>
                      
                      <div className="grid md:grid-cols-3 gap-4">
                        <div>
                          <label className="block font-elegant text-sm tracking-wider mb-2">
                            City *
                          </label>
                          <div className="relative">
                            <Building className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                            <input
                              {...register('city')}
                              type="text"
                              className={`w-full pl-11 pr-4 py-3 border font-elegant focus:outline-none focus:border-primary transition-colors ${
                                errors.city ? 'border-destructive' : 'border-border'
                              }`}
                              placeholder="City"
                            />
                          </div>
                          {errors.city && (
                            <p className="text-destructive text-sm mt-1">{errors.city.message}</p>
                          )}
                        </div>
                        
                        <div>
                          <label className="block font-elegant text-sm tracking-wider mb-2">
                            State *
                          </label>
                          <select
                            {...register('state')}
                            className={`w-full px-4 py-3 border font-elegant focus:outline-none focus:border-primary transition-colors bg-transparent ${
                              errors.state ? 'border-destructive' : 'border-border'
                            }`}
                          >
                            <option value="">Select State</option>
                            {indianStates.map((state) => (
                              <option key={state} value={state}>{state}</option>
                            ))}
                          </select>
                          {errors.state && (
                            <p className="text-destructive text-sm mt-1">{errors.state.message}</p>
                          )}
                        </div>
                        
                        <div>
                          <label className="block font-elegant text-sm tracking-wider mb-2">
                            Pincode *
                          </label>
                          <input
                            {...register('pincode')}
                            type="text"
                            maxLength={6}
                            className={`w-full px-4 py-3 border font-elegant focus:outline-none focus:border-primary transition-colors ${
                              errors.pincode ? 'border-destructive' : 'border-border'
                            }`}
                            placeholder="400001"
                          />
                          {errors.pincode && (
                            <p className="text-destructive text-sm mt-1">{errors.pincode.message}</p>
                          )}
                        </div>
                      </div>
                    </div>
                  </motion.div>

                  {/* Payment Method */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.3 }}
                    className="bg-background p-6 md:p-8"
                  >
                    <h2 className="font-serif text-xl mb-6 flex items-center gap-3">
                      <CreditCard className="w-5 h-5 text-primary" />
                      Payment Method
                    </h2>
                    
                    <div className="space-y-4">
                      {/* Prepaid Option */}
                      <label
                        className={`flex items-start gap-4 p-4 border-2 cursor-pointer transition-colors ${
                          selectedPayment === 'prepaid'
                            ? 'border-primary bg-primary/5'
                            : 'border-border hover:border-primary/50'
                        }`}
                      >
                        <input
                          {...register('paymentMethod')}
                          type="radio"
                          value="prepaid"
                          className="mt-1 w-4 h-4 text-primary"
                        />
                        <div className="flex-1">
                          <div className="flex items-center justify-between">
                            <span className="font-elegant font-medium">Pay Online</span>
                            <CreditCard className="w-5 h-5 text-primary" />
                          </div>
                          <p className="text-sm text-muted-foreground mt-1">
                            Credit Card, Debit Card, UPI, Net Banking
                          </p>
                        </div>
                      </label>

                      {/* COD Option */}
                      <label
                        className={`flex items-start gap-4 p-4 border-2 cursor-pointer transition-colors ${
                          selectedPayment === 'cod'
                            ? 'border-primary bg-primary/5'
                            : 'border-border hover:border-primary/50'
                        }`}
                      >
                        <input
                          {...register('paymentMethod')}
                          type="radio"
                          value="cod"
                          className="mt-1 w-4 h-4 text-primary"
                        />
                        <div className="flex-1">
                          <div className="flex items-center justify-between">
                            <span className="font-elegant font-medium">Cash on Delivery</span>
                            <Truck className="w-5 h-5 text-primary" />
                          </div>
                          <p className="text-sm text-muted-foreground mt-1">
                            Pay when your order is delivered
                          </p>
                        </div>
                      </label>

                      {errors.paymentMethod && (
                        <p className="text-destructive text-sm">{errors.paymentMethod.message}</p>
                      )}
                    </div>
                  </motion.div>
                </div>

                {/* Right Column - Order Summary */}
                <div className="lg:col-span-1">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="bg-background p-6 md:p-8 sticky top-28"
                  >
                    <h2 className="font-serif text-xl mb-6">Order Summary</h2>
                    
                    {/* Cart Items */}
                    <div className="space-y-4 mb-6 max-h-64 overflow-y-auto">
                      {cartItems.map((item) => (
                        <div key={item.id} className="flex gap-4">
                          <div className="w-16 h-20 bg-secondary overflow-hidden flex-shrink-0">
                            <img
                              src={item.image}
                              alt={item.name}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div className="flex-1 min-w-0">
                            <h3 className="font-serif text-sm truncate">{item.name}</h3>
                            <p className="text-sm text-muted-foreground">Qty: {item.quantity}</p>
                            <p className="text-sm text-primary font-medium">
                              {formatPrice(item.price * item.quantity)}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="border-t border-border pt-4 space-y-3">
                      <div className="flex justify-between font-elegant">
                        <span className="text-muted-foreground">Subtotal</span>
                        <span>{formatPrice(cartTotal)}</span>
                      </div>
                      <div className="flex justify-between font-elegant">
                        <span className="text-muted-foreground">Shipping</span>
                        <span className={shippingCost === 0 ? 'text-green-600' : ''}>
                          {shippingCost === 0 ? 'Free' : formatPrice(shippingCost)}
                        </span>
                      </div>
                      {shippingCost > 0 && (
                        <p className="text-xs text-muted-foreground">
                          Add {formatPrice(1999 - cartTotal)} more for free shipping
                        </p>
                      )}
                      <div className="border-t border-border pt-3">
                        <div className="flex justify-between">
                          <span className="font-serif text-lg">Total</span>
                          <span className="font-serif text-xl text-primary">
                            {formatPrice(orderTotal)}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Place Order Button */}
                    <button
                      type="submit"
                      disabled={isProcessing}
                      className="w-full mt-6 luxury-button-primary disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {isProcessing ? (
                        <span className="flex items-center justify-center gap-2">
                          <motion.span
                            animate={{ rotate: 360 }}
                            transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                            className="w-5 h-5 border-2 border-primary-foreground border-t-transparent rounded-full"
                          />
                          Processing...
                        </span>
                      ) : (
                        `Place Order • ${formatPrice(orderTotal)}`
                      )}
                    </button>

                    {/* Trust Badges */}
                    <div className="mt-6 pt-6 border-t border-border">
                      <div className="flex items-center gap-2 text-sm text-muted-foreground mb-3">
                        <Shield className="w-4 h-4 text-primary" />
                        <span className="font-elegant">Secure Checkout</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground mb-3">
                        <Truck className="w-4 h-4 text-primary" />
                        <span className="font-elegant">Free shipping on ₹1999+</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Check className="w-4 h-4 text-primary" />
                        <span className="font-elegant">7-day easy returns</span>
                      </div>
                    </div>
                  </motion.div>
                </div>
              </div>
            </form>
          </div>
        </section>

        <Footer />
      </main>
    </>
  );
};

export default Checkout;
