import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Loader2, CheckCircle, AlertCircle, ExternalLink, Upload, Smartphone, FileText } from 'lucide-react';
import { toast } from 'sonner';

const TicketRegistration = () => {
  const [step, setStep] = useState(1);
  const [email, setEmail] = useState('');
  const [paymentScreenshot, setPaymentScreenshot] = useState<File | null>(null);
  const navigate = useNavigate();
  const location = useLocation();

  // Reset flow on entry when requested
  useEffect(() => {
    const searchParams = new URLSearchParams(location.search);
    const shouldReset =
      Boolean((location.state as any)?.resetTickets) || searchParams.get('reset') === '1';
    if (shouldReset) {
      setStep(1);
      setEmail('');
      setPaymentScreenshot(null);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleNextStep = () => {
    if (step === 1) {
      if (!email) {
        toast.error('Please enter your email address');
        return;
      }
      setStep(2);
    } else if (step === 2) {
      if (!paymentScreenshot) {
        toast.error('Please upload payment screenshot');
        return;
      }
      setStep(3);
    }
  };

  const handlePaymentScreenshot = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) { // 5MB limit
        toast.error('File size should be less than 5MB');
        return;
      }
      setPaymentScreenshot(file);
      toast.success('Screenshot uploaded successfully!');
    }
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
          <p className="text-muted-foreground">Complete your registration in 3 simple steps</p>
        </div>

        {/* Step Indicator */}
        <div className="flex justify-center mb-8">
          <div className="flex items-center space-x-4">
            {[
              { num: 1, icon: Smartphone, label: 'Scan & Pay' },
              { num: 2, icon: Upload, label: 'Upload Screenshot' },
              { num: 3, icon: FileText, label: 'Fill Form' }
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
                {index < 2 && (
                  <div className={`w-8 h-0.5 ml-4 ${step > stepItem.num ? 'bg-primary' : 'bg-muted'}`} />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Step 1: Scan & Pay */}
        {step === 1 && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Smartphone className="w-5 h-5 mr-2" />
                Step 1: Scan QR Code & Pay ₹349
              </CardTitle>
              <CardDescription>
                Scan the QR code below with any UPI app to make payment
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="text-center">
                <div className="bg-white p-6 rounded-xl inline-block shadow-lg border-2 border-primary/20">
                  {/* Replace this with your actual QR code image */}
                  <img 
                    src="/payment-qr.png" 
                    alt="Payment QR Code" 
                    className="w-64 h-64 object-contain"
                    onError={(e) => {
                      // Fallback if image doesn't exist
                      e.currentTarget.style.display = 'none';
                      e.currentTarget.nextElementSibling?.classList.remove('hidden');
                    }}
                  />
                  <div className="hidden bg-gray-200 w-64 h-64 flex items-center justify-center rounded-lg">
                    <div className="text-center text-gray-349">
                      <AlertCircle className="w-12 h-12 mx-auto mb-2" />
                      <p className="text-sm">Upload your QR code image</p>
                      <p className="text-xs">as /public/payment-qr.png</p>
                    </div>
                  </div>
                </div>
              </div>

              <Alert>
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>
                  <strong>Payment Amount: ₹349</strong><br />
                  After payment, take a screenshot of the success message and proceed to next step.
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

                <Button onClick={handleNextStep} className="w-full" size="lg">
                  I've Made the Payment - Next Step
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Step 2: Upload Screenshot */}
        {step === 2 && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Upload className="w-5 h-5 mr-2" />
                Step 2: Upload Payment Screenshot
              </CardTitle>
              <CardDescription>
                Upload the screenshot of your successful payment
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <Alert>
                <CheckCircle className="h-4 w-4" />
                <AlertDescription>
                  Email: <strong>{email}</strong><br />
                  Please upload a clear screenshot of your payment confirmation.
                </AlertDescription>
              </Alert>

              <div className="border-2 border-dashed border-primary/30 rounded-lg p-8 text-center">
                <Upload className="w-12 h-12 mx-auto mb-4 text-primary/50" />
                <Label htmlFor="screenshot" className="cursor-pointer">
                  <div className="space-y-2">
                    <p className="text-lg font-medium">Click to upload screenshot</p>
                    <p className="text-sm text-muted-foreground">PNG, JPG up to 5MB</p>
                  </div>
                  <Input
                    id="screenshot"
                    type="file"
                    accept="image/*"
                    onChange={handlePaymentScreenshot}
                    className="hidden"
                  />
                </Label>
              </div>

              {paymentScreenshot && (
                <Alert>
                  <CheckCircle className="h-4 w-4 text-green-600" />
                  <AlertDescription className="text-green-800">
                    ✓ Screenshot uploaded: <strong>{paymentScreenshot.name}</strong>
                  </AlertDescription>
                </Alert>
              )}

              <div className="flex gap-4">
                <Button variant="outline" onClick={() => setStep(1)} className="flex-1">
                  Back
                </Button>
                <Button 
                  onClick={handleNextStep} 
                  className="flex-1" 
                  disabled={!paymentScreenshot}
                  size="lg"
                >
                  Continue to Form
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Step 3: Google Form */}
        {step === 3 && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <FileText className="w-5 h-5 mr-2" />
                Step 3: Fill Registration Form
              </CardTitle>
              <CardDescription>
                Complete your registration by filling the Google Form
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <Alert>
                <CheckCircle className="h-4 w-4 text-green-600" />
                <AlertDescription className="text-green-800">
                  <strong>Payment Received!</strong><br />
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
