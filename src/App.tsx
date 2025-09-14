import { useState } from 'react';
import { Header } from './components/Header';
import { CreateInvoiceCard } from './components/CreateInvoiceCard';
import { TimePeriodSelector } from './components/TimePeriodSelector';
import { EarningsCard } from './components/EarningsCard';
import { IncomeChart } from './components/IncomeChart';
import { InvoiceList } from './components/InvoiceList';
import { Footer } from './components/Footer';
import type { TimePeriod } from './types';
import { mockInvoices, mockEarningsData, mockChartData } from './data/mockData';

function App() {
  const [selectedPeriod, setSelectedPeriod] = useState<TimePeriod>('3Months');

  const handleCreateNewInvoice = () => {
    console.log('Creating new invoice...');
  };

  const handleUploadExisting = () => {
    console.log('Uploading existing invoice...');
  };

  const handleUpdateStatus = () => {
    console.log('Updating invoice status...');
  };

  const handleBack = () => {
    console.log('Going back...');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-pink-50">
      <div className="max-w-md mx-auto bg-white min-h-screen shadow-lg">
        <Header title="Dashboard" onBack={handleBack} />
        
        <div className="pt-6">
          <CreateInvoiceCard
            onCreateNew={handleCreateNewInvoice}
            onUploadExisting={handleUploadExisting}
          />
          
          <TimePeriodSelector
            selected={selectedPeriod}
            onSelect={setSelectedPeriod}
          />
          
          <EarningsCard data={mockEarningsData} />
          
          <IncomeChart data={mockChartData} />
          
          <InvoiceList
            invoices={mockInvoices}
            onUpdateStatus={handleUpdateStatus}
          />
          
          <Footer />
        </div>
      </div>
    </div>
  );
}

export default App;