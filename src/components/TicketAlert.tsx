import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from './ui/button';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from './ui/dialog';
import { Ticket, Sparkles, X } from 'lucide-react';

export const TicketAlert = () => {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    // Check if user has already seen the alert today
    const lastShown = localStorage.getItem('ticketAlertLastShown');
    const today = new Date().toDateString();
    
    if (lastShown !== today) {
      // Show alert after a short delay
      const timer = setTimeout(() => {
        setIsOpen(true);
        localStorage.setItem('ticketAlertLastShown', today);
      }, 2000);

      return () => clearTimeout(timer);
    }
  }, []);

  const handleGetTickets = () => {
    setIsOpen(false);
    navigate('/tickets');
  };

  const handleClose = () => {
    setIsOpen(false);
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <DialogTitle className="flex items-center text-xl font-bold gradient-text-hero">
              <Ticket className="w-6 h-6 mr-2" />
              Get Your Pass Now!
            </DialogTitle>
            <Button
              variant="ghost"
              size="sm"
              onClick={handleClose}
              className="h-6 w-6 p-0"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
          <DialogDescription className="text-center py-4">
            <div className="space-y-4">
              <div className="relative">
                <div className="text-4xl font-bold bg-gradient-to-r from-primary via-secondary to-primary bg-clip-text text-transparent animate-pulse">
                  E-SUMMIT '25
                </div>
                <Sparkles className="absolute -top-2 -right-2 w-6 h-6 text-yellow-400 animate-bounce" />
              </div>
              
              <p className="text-muted-foreground">
                Don't miss out on the biggest entrepreneurship event of the year!
              </p>
              
              <div className="bg-gradient-to-r from-primary/10 to-secondary/10 p-4 rounded-lg border border-primary/20">
                <p className="text-sm font-medium mb-2">🎟️ Early Bird Offer</p>
                <p className="text-2xl font-bold text-primary">₹500 Only</p>
                <p className="text-xs text-muted-foreground">Limited Time Offer</p>
              </div>
              
              <div className="text-sm text-muted-foreground space-y-1">
                <p>✨ Meet Industry Leaders</p>
                <p>🚀 Startup Competitions</p>
                <p>🎯 Networking Opportunities</p>
                <p>🏆 Win Amazing Prizes</p>
              </div>
            </div>
          </DialogDescription>
        </DialogHeader>
        
        <div className="flex flex-col gap-3 pt-4">
          <Button 
            onClick={handleGetTickets}
            className="w-full bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 text-white font-semibold py-3 animate-pulse"
            size="lg"
          >
            <Ticket className="w-5 h-5 mr-2" />
            Get Your Ticket Now!
          </Button>
          
          <Button 
            variant="outline" 
            onClick={handleClose}
            className="w-full"
          >
            Maybe Later
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};