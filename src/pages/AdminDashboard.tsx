import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { QrCode, Users, CheckCircle, XCircle, Search, Download } from 'lucide-react';
import { collection, getDocs, query, orderBy, where } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { toast } from 'sonner';

interface Registration {
  id: string;
  email: string;
  ticketId: string;
  verified: boolean;
  registrationDate: any;
  verificationTime?: any;
  paymentScreenshot: string;
}

const AdminDashboard = () => {
  const [registrations, setRegistrations] = useState<Registration[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    fetchRegistrations();
  }, []);

  const fetchRegistrations = async () => {
    try {
      const q = query(collection(db, 'registrations'), orderBy('registrationDate', 'desc'));
      const querySnapshot = await getDocs(q);
      const regs: Registration[] = [];
      
      querySnapshot.forEach((doc) => {
        regs.push({ id: doc.id, ...doc.data() } as Registration);
      });
      
      setRegistrations(regs);
    } catch (error) {
      console.error('Error fetching registrations:', error);
      toast.error('Failed to fetch registrations');
    }
    setLoading(false);
  };

  const filteredRegistrations = registrations.filter(reg =>
    reg.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    reg.ticketId.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const stats = {
    total: registrations.length,
    verified: registrations.filter(r => r.verified).length,
    pending: registrations.filter(r => !r.verified).length
  };

  const exportData = () => {
    const csvContent = [
      ['Email', 'Ticket ID', 'Registration Date', 'Verified', 'Verification Time'],
      ...registrations.map(reg => [
        reg.email,
        reg.ticketId,
        reg.registrationDate?.toDate?.()?.toLocaleDateString() || 'N/A',
        reg.verified ? 'Yes' : 'No',
        reg.verificationTime?.toDate?.()?.toLocaleDateString() || 'N/A'
      ])
    ].map(row => row.join(',')).join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `esummit-registrations-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p>Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background py-20 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-4xl font-bold gradient-text-hero mb-2">Admin Dashboard</h1>
            <p className="text-muted-foreground">Manage E-Summit '25 registrations</p>
          </div>
          <div className="flex gap-4">
            <Button onClick={() => navigate('/scanner')} variant="outline">
              <QrCode className="w-4 h-4 mr-2" />
              QR Scanner
            </Button>
            <Button onClick={exportData}>
              <Download className="w-4 h-4 mr-2" />
              Export Data
            </Button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Registrations</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.total}</div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Verified Entries</CardTitle>
              <CheckCircle className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">{stats.verified}</div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Pending Verification</CardTitle>
              <XCircle className="h-4 w-4 text-orange-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-orange-600">{stats.pending}</div>
            </CardContent>
          </Card>
        </div>

        {/* Search */}
        <Card className="mb-6">
          <CardContent className="pt-6">
            <div className="relative">
              <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search by email or ticket ID..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
          </CardContent>
        </Card>

        {/* Registrations Table */}
        <Card>
          <CardHeader>
            <CardTitle>Registrations</CardTitle>
            <CardDescription>
              All E-Summit '25 ticket registrations
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b">
                    <th className="text-left p-2">Email</th>
                    <th className="text-left p-2">Ticket ID</th>
                    <th className="text-left p-2">Registration Date</th>
                    <th className="text-left p-2">Status</th>
                    <th className="text-left p-2">Verification Time</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredRegistrations.map((reg) => (
                    <tr key={reg.id} className="border-b hover:bg-muted/50">
                      <td className="p-2">{reg.email}</td>
                      <td className="p-2 font-mono text-sm">{reg.ticketId}</td>
                      <td className="p-2">
                        {reg.registrationDate?.toDate?.()?.toLocaleDateString() || 'N/A'}
                      </td>
                      <td className="p-2">
                        <Badge variant={reg.verified ? 'default' : 'secondary'}>
                          {reg.verified ? 'Verified' : 'Pending'}
                        </Badge>
                      </td>
                      <td className="p-2">
                        {reg.verificationTime?.toDate?.()?.toLocaleDateString() || '-'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              
              {filteredRegistrations.length === 0 && (
                <div className="text-center py-8 text-muted-foreground">
                  No registrations found
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default AdminDashboard;