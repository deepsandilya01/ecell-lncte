import { Navigation } from '../components/Navigation';
import { Footer } from '../components/Footer';
import { Button } from '../components/ui/button';
import { useNavigate } from 'react-router-dom';

const Terms = () => {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main className="pt-16 sm:pt-20">
        <section className="section-padding">
          <div className="container-custom max-w-3xl">
            <h1 className="heading-gradient mb-6">Terms & Conditions</h1>
            <p className="text-muted-foreground mb-6">
              By accessing or using our website, you agree to comply with the following terms and conditions.
            </p>
            <ul className="list-disc pl-6 space-y-2 mb-8">
              <li>Eligibility: You must be at least 18 years old to use our services.</li>
              <li>Account Responsibility: You are responsible for maintaining the confidentiality of your account and password.</li>
              <li>Pricing & Availability: Prices and product availability are subject to change without prior notice.</li>
              <li>Order Acceptance: Your order is considered accepted only after confirmation by us via email/SMS.</li>
              <li>Prohibited Activities: Misuse of the website, fraudulent transactions, or violation of law is strictly prohibited.</li>
              <li>Governing Law: All disputes will be subject to the jurisdiction of Madhya Pradesh.</li>
            </ul>
            <Button onClick={() => navigate(-1)}>Go Back</Button>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Terms;


