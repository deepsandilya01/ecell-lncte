import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { CheckCircle, AlertCircle, ExternalLink, Smartphone, FileText, CreditCard } from 'lucide-react';
import { toast } from 'sonner';

const TicketRegistration = () => {
  const [step, setStep] = useState(1);
  const [email, setEmail] = useState('');
  const navigate = useNavigate();
  const location = useLocation();

  // Reset flow on entry when requested
  useEffect(() => {
    const searchParams = new URLSearchParams(location.search);
    const shouldReset =
      Boolean((location.state as any)?.resetTickets) || searchParams.get('reset') === '1';
    const isPaid = searchParams.get('paid') === '1';
    if (shouldReset) {
      setStep(1);
      setEmail('');
    } else if (isPaid) {
      setStep(2);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleInitiatePayment = () => {
    if (!email) {
      toast.error('Please enter your email address');
      return;
    }
    const amountInRupees = 349;
    const gatewayBase = import.meta.env.VITE_PHONEPE_GATEWAY_URL as string | undefined;
    const merchantId = import.meta.env.VITE_PHONEPE_MERCHANT_ID as string | undefined;
    const returnUrl = `${window.location.origin}/tickets?paid=1`;
    if (!gatewayBase || !merchantId) {
      toast.error('Payment gateway is not configured yet. Please try again later.');
      return;
    }
    const url = `${gatewayBase}?merchantId=${encodeURIComponent(
      merchantId
    )}&amount=${encodeURIComponent(amountInRupees)}&email=${encodeURIComponent(
      email
    )}&returnUrl=${encodeURIComponent(returnUrl)}`;
    // Redirect to PhonePe (or your backend that creates the transaction and redirects)
    window.location.href = url;
  };

  const openGoogleForm = () => {
    // Replace with your actual Google Form URL
    window.open('https://forms.gle/f7LaZ5QrjxJ8yJFCA', '_blank');
    toast.success('Registration completed! Please fill the form.');
  };

  return (
    <div className="min-h-screen bg-background py-20 px-4">
      <div className="container mx-auto max-w-2xl">
        <div className="mb-4">
          <Button variant="outline" onClick={() => navigate(-1)}>
            Go Back
          </Button>
        </div>
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold gradient-text-hero mb-4">E-Summit '25 Registration</h1>
          <p className="text-muted-foreground">Complete your registration in 2 simple steps</p>
        </div>

        {/* Step Indicator */}
        <div className="flex justify-center mb-8">
          <div className="flex items-center space-x-4">
            {[
              { num: 1, icon: Smartphone, label: 'Pay via Gateway' },
              { num: 2, icon: FileText, label: 'Fill Form' }
            ].map((stepItem, index) => (
              <div key={stepItem.num} className="flex items-center">
                <div className={`w-12 h-12 rounded-full flex flex-col items-center justify-center text-xs font-medium ${
                  step >= stepItem.num ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'
                }`}>
                  {step > stepItem.num ? (
                    <CheckCircle className="w-6 h-6" />
                  ) : (
                    <>
                      <stepItem.icon className="w-4 h-4" />
                      <span className="text-xs mt-1">{stepItem.num}</span>
                    </>
                  )}
                </div>
                <div className="ml-2 text-xs text-center hidden sm:block">
                  <div className={step >= stepItem.num ? 'text-primary font-medium' : 'text-muted-foreground'}>
                    {stepItem.label}
                  </div>
                </div>
                {index < 1 && (
                  <div className={`w-8 h-0.5 ml-4 ${step > stepItem.num ? 'bg-primary' : 'bg-muted'}`} />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Step 1: Initiate Payment via PhonePe Gateway */}
        {step === 1 && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <CreditCard className="w-5 h-5 mr-2" />
                Step 1: Pay ₹349 via Payment Gateway
              </CardTitle>
              <CardDescription>
                You'll be redirected to a secure PhonePe payment gateway
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <Alert>
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>
                  <strong>Payment Amount: ₹349</strong><br />
                  You will be redirected to PhonePe to complete payment. After payment, you'll be returned here.
                </AlertDescription>
              </Alert>

              <div className="space-y-4">
                <div>
                  <Label htmlFor="email">Your Email Address</Label>
                  <Input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="your.email@example.com"
                    required
                  />
                </div>

                <Button onClick={handleInitiatePayment} className="w-full" size="lg">
                  Pay with PhonePe (UPI/Cards)
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Step 2: Google Form */}
        {step === 2 && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <FileText className="w-5 h-5 mr-2" />
                Step 2: Fill Registration Form
              </CardTitle>
              <CardDescription>
                Complete your registration by filling the Google Form
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <Alert>
                <CheckCircle className="h-4 w-4 text-green-600" />
                <AlertDescription className="text-green-800">
                  <strong>Payment Completed!</strong><br />
                  Email: {email}<br />
                  Your ticket will be sent to your email after verification.
                </AlertDescription>
              </Alert>

              <div className="text-center space-y-4">
                <div className="bg-gradient-to-r from-primary/10 to-secondary/10 p-6 rounded-lg">
                  <h3 className="text-xl font-bold mb-2">Almost Done! 🎉</h3>
                  <p className="text-muted-foreground">
                    Click below to fill the registration form with your details
                  </p>
                </div>

                <Button onClick={openGoogleForm} size="lg" className="w-full">
                  <ExternalLink className="w-5 h-5 mr-2" />
                  Fill Registration Form
                </Button>

                <div className="text-sm text-muted-foreground space-y-1">
                  <p>✅ Payment: Completed</p>
                  <p>✅ Screenshot: Uploaded</p>
                  <p>🔄 Form: Click above to complete</p>
                </div>
              </div>

              <Button 
                variant="outline" 
                onClick={() => navigate('/')} 
                className="w-full"
              >
                Back to Home
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
      
      {/* Refund Policy (only) */}
      <div className="container mx-auto max-w-3xl mt-12">
        <Card>
          <CardHeader>
            <CardTitle>Refund Policy</CardTitle>
            <CardDescription>Please review before proceeding</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3 mt-2">
              <p>WE do not provide any refunds</p>
              <p>Business name: Sarvesh Kumar</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default TicketRegistration;
