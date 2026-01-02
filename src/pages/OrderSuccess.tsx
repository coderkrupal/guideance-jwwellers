import { useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { CheckCircle, Package, Truck, ArrowRight } from 'lucide-react';
import AnnouncementBar from '@/components/layout/AnnouncementBar';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';

interface OrderState {
  orderNumber: string;
  paymentMethod: 'prepaid' | 'cod';
  total: number;
}

const OrderSuccess = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const orderState = location.state as OrderState | null;

  useEffect(() => {
    if (!orderState) {
      navigate('/');
    }
  }, [orderState, navigate]);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(price);
  };

  if (!orderState) {
    return null;
  }

  return (
    <>
      <Helmet>
        <title>Order Confirmed | Lumière</title>
        <meta name="description" content="Your order has been placed successfully." />
      </Helmet>

      <main className="min-h-screen">
        <AnnouncementBar />
        <Navbar />

        <section className="pt-32 pb-20">
          <div className="luxury-container">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="max-w-2xl mx-auto text-center"
            >
              {/* Success Icon */}
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.5, delay: 0.2, type: 'spring' }}
                className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-8"
              >
                <CheckCircle className="w-12 h-12 text-green-600" />
              </motion.div>

              <h1 className="font-serif text-3xl md:text-4xl mb-4">
                Thank You for Your Order!
              </h1>
              <p className="font-elegant text-lg text-muted-foreground mb-8">
                Your order has been placed successfully. We'll send you an email confirmation shortly.
              </p>

              {/* Order Details Card */}
              <div className="bg-secondary p-8 mb-8 text-left">
                <div className="flex items-center justify-between mb-6 pb-6 border-b border-border">
                  <div>
                    <p className="font-elegant text-sm text-muted-foreground mb-1">Order Number</p>
                    <p className="font-serif text-xl text-primary">{orderState.orderNumber}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-elegant text-sm text-muted-foreground mb-1">Total Amount</p>
                    <p className="font-serif text-xl">{formatPrice(orderState.total)}</p>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                      <Package className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-elegant font-medium">Order Confirmed</p>
                      <p className="text-sm text-muted-foreground">
                        We've received your order and will begin processing it soon.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-muted rounded-full flex items-center justify-center flex-shrink-0">
                      <Truck className="w-5 h-5 text-muted-foreground" />
                    </div>
                    <div>
                      <p className="font-elegant font-medium text-muted-foreground">Shipping</p>
                      <p className="text-sm text-muted-foreground">
                        Expected delivery within 5-7 business days.
                      </p>
                    </div>
                  </div>
                </div>

                {orderState.paymentMethod === 'cod' && (
                  <div className="mt-6 p-4 bg-amber-50 border border-amber-200 text-amber-800">
                    <p className="font-elegant text-sm">
                      <strong>Cash on Delivery:</strong> Please keep {formatPrice(orderState.total)} ready at the time of delivery.
                    </p>
                  </div>
                )}
              </div>

              {/* Actions */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  to="/shop"
                  className="inline-flex items-center justify-center gap-2 luxury-button-primary"
                >
                  Continue Shopping
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/"
                  className="luxury-button-outline"
                >
                  Back to Home
                </Link>
              </div>
            </motion.div>
          </div>
        </section>

        <Footer />
      </main>
    </>
  );
};

export default OrderSuccess;
