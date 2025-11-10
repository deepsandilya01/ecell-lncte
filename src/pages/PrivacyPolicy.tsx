import { Navigation } from '../components/Navigation';
import { Footer } from '../components/Footer';
import { Button } from '../components/ui/button';
import { useNavigate } from 'react-router-dom';

const PrivacyPolicy = () => {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main className="pt-16 sm:pt-20">
        <section className="section-padding">
          <div className="container-custom max-w-3xl">
            <h1 className="heading-gradient mb-6">Privacy Policy</h1>
            <p className="text-muted-foreground mb-6">
              We value your privacy and are committed to protecting your personal data.
            </p>
            <ul className="list-disc pl-6 space-y-2 mb-8">
              <li>Information Collected: Name, email, phone number, shipping/billing address, and payment details.</li>
              <li>Usage of Data: To process orders, improve services, send updates/offers, and customer support.</li>
              <li>Data Sharing: We do not sell or trade your personal information. Data may be shared with delivery/logistics partners only.</li>
              <li>Data Security: We use secure encryption and trusted payment gateways.</li>
              <li>Opt-Out: You can unsubscribe from promotional emails anytime.</li>
              <li>Contact: For any privacy concerns, email us.</li>
              <li>Refund Policy: We do not provide any refunds.</li>
            </ul>
            <Button onClick={() => navigate(-1)}>Go Back</Button>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default PrivacyPolicy;


