import { useState, useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { CheckCircle, XCircle, Camera, Loader2 } from 'lucide-react';
import { Html5QrcodeScanner } from 'html5-qrcode';
import { collection, query, where, getDocs, updateDoc, doc } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { toast } from 'sonner';

interface TicketData {
  id: string;
  email: string;
  ticketId: string;
  verified: boolean;
  registrationDate: any;
}

const TicketScanner = () => {
  const [scanning, setScanning] = useState(false);
  const [ticketData, setTicketData] = useState<TicketData | null>(null);
  const [verificationStatus, setVerificationStatus] = useState<'idle' | 'valid' | 'invalid' | 'already-used'>('idle');
  const [loading, setLoading] = useState(false);
  const scannerRef = useRef<Html5QrcodeScanner | null>(null);

  useEffect(() => {
    return () => {
      // Cleanup scanner on unmount
      if (scannerRef.current) {
        scannerRef.current.clear();
      }
    };
  }, []);

  const startScanning = () => {
    setScanning(true);
    setTicketData(null);
    setVerificationStatus('idle');

    const scanner = new Html5QrcodeScanner(
      'qr-reader',
      {
        fps: 10,
        qrbox: { width: 250, height: 250 },
        aspectRatio: 1.0,
      },
      false
    );

    scannerRef.current = scanner;

    scanner.render(
      (decodedText) => {
        // QR code successfully scanned
        handleQRCodeScan(decodedText);
        scanner.clear();
        setScanning(false);
      },
      (error) => {
        // Handle scan error (optional)
        console.warn('QR scan error:', error);
      }
    );
  };

  const stopScanning = () => {
    if (scannerRef.current) {
      scannerRef.current.clear();
      scannerRef.current = null;
    }
    setScanning(false);
  };

  const handleQRCodeScan = async (ticketId: string) => {
    setLoading(true);
    try {
      // Query Firestore for the ticket
      const q = query(collection(db, 'registrations'), where('ticketId', '==', ticketId));
      const querySnapshot = await getDocs(q);

      if (querySnapshot.empty) {
        setVerificationStatus('invalid');
        toast.error('Invalid ticket - not found in database');
        setLoading(false);
        return;
      }

      const ticketDoc = querySnapshot.docs[0];
      const ticket = { id: ticketDoc.id, ...ticketDoc.data() } as TicketData;

      if (ticket.verified) {
        setVerificationStatus('already-used');
        setTicketData(ticket);
        toast.warning('Ticket already used for entry');
      } else {
        // Mark ticket as verified
        await updateDoc(doc(db, 'registrations', ticket.id), {
          verified: true,
          verificationTime: new Date()
        });

        setVerificationStatus('valid');
        setTicketData({ ...ticket, verified: true });
        toast.success('Valid ticket - Entry granted!');
      }
    } catch (error) {
      console.error('Error verifying ticket:', error);
      setVerificationStatus('invalid');
      toast.error('Error verifying ticket');
    }
    setLoading(false);
  };

  const resetScanner = () => {
    setTicketData(null);
    setVerificationStatus('idle');
    setScanning(false);
    if (scannerRef.current) {
      scannerRef.current.clear();
      scannerRef.current = null;
    }
  };

  return (
    <div className="min-h-screen bg-background py-20 px-4">
      <div className="container mx-auto max-w-2xl">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold gradient-text-hero mb-4">E-Summit '25 Ticket Scanner</h1>
          <p className="text-muted-foreground">Scan QR codes to verify event tickets</p>
        </div>

        <Card className="mb-6">
          <CardHeader>
            <CardTitle>QR Code Scanner</CardTitle>
            <CardDescription>
              Position the QR code within the scanner frame to verify tickets
            </CardDescription>
          </CardHeader>
          <CardContent>
            {!scanning && verificationStatus === 'idle' && (
              <div className="text-center">
                <Button onClick={startScanning} size="lg">
                  <Camera className="w-5 h-5 mr-2" />
                  Start Scanning
                </Button>
              </div>
            )}

            {scanning && (
              <div className="space-y-4">
                <div id="qr-reader" className="w-full"></div>
                <div className="text-center">
                  <Button onClick={stopScanning} variant="outline">
                    Stop Scanning
                  </Button>
                </div>
              </div>
            )}

            {loading && (
              <div className="text-center py-8">
                <Loader2 className="w-8 h-8 animate-spin mx-auto mb-4" />
                <p>Verifying ticket...</p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Verification Results */}
        {verificationStatus !== 'idle' && !loading && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                {verificationStatus === 'valid' && (
                  <>
                    <CheckCircle className="w-5 h-5 mr-2 text-green-500" />
                    Valid Ticket
                  </>
                )}
                {verificationStatus === 'invalid' && (
                  <>
                    <XCircle className="w-5 h-5 mr-2 text-red-500" />
                    Invalid Ticket
                  </>
                )}
                {verificationStatus === 'already-used' && (
                  <>
                    <XCircle className="w-5 h-5 mr-2 text-orange-500" />
                    Already Used
                  </>
                )}
              </CardTitle>
            </CardHeader>
            <CardContent>
              {verificationStatus === 'valid' && (
                <Alert className="border-green-200 bg-green-50">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                  <AlertDescription className="text-green-800">
                    <strong>Entry Granted!</strong> This is a valid ticket for E-Summit '25.
                  </AlertDescription>
                </Alert>
              )}

              {verificationStatus === 'invalid' && (
                <Alert className="border-red-200 bg-red-50">
                  <XCircle className="h-4 w-4 text-red-600" />
                  <AlertDescription className="text-red-800">
                    <strong>Entry Denied!</strong> This ticket is not valid or not found in our database.
                  </AlertDescription>
                </Alert>
              )}

              {verificationStatus === 'already-used' && (
                <Alert className="border-orange-200 bg-orange-50">
                  <XCircle className="h-4 w-4 text-orange-600" />
                  <AlertDescription className="text-orange-800">
                    <strong>Entry Denied!</strong> This ticket has already been used for entry.
                  </AlertDescription>
                </Alert>
              )}

              {ticketData && (
                <div className="mt-4 p-4 bg-muted rounded-lg">
                  <h4 className="font-semibold mb-2">Ticket Details:</h4>
                  <div className="space-y-1 text-sm">
                    <p><strong>Ticket ID:</strong> {ticketData.ticketId}</p>
                    <p><strong>Email:</strong> {ticketData.email}</p>
                    <p><strong>Registration Date:</strong> {
                      ticketData.registrationDate?.toDate?.()?.toLocaleDateString() || 'N/A'
                    }</p>
                    <p><strong>Status:</strong> {ticketData.verified ? 'Used' : 'Valid'}</p>
                  </div>
                </div>
              )}

              <div className="mt-6 text-center">
                <Button onClick={resetScanner}>
                  Scan Another Ticket
                </Button>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
};

export default TicketScanner;