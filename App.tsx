
import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import ServiceCard from './components/ServiceCard';
import Tabs from './components/Tabs';
import AlertTicker from './components/AlertTicker';
import BannerSlider from './components/BannerSlider'; 
import StatCard from './components/StatCard';
import AIAssistant from './components/AIAssistant';
import { PromoCard, CategoryCard, FeaturedBanner } from './components/DashboardComponents'; 
import { AppView, ServiceCategory } from './types';
import { SERVICES, SERVICE_CATEGORIES } from './constants';
import { Search, Wallet, TrendingUp, Users, AlertTriangle, CreditCard, Activity, Landmark, Smartphone, Fingerprint, ShieldCheck } from 'lucide-react';

// View Components
import AccountSettings from './components/AccountSettings';
import HelpSupport from './components/HelpSupport';
import CommissionPlans from './components/CommissionPlans';
import InvoiceHistory from './components/InvoiceHistory';
import BusinessReports from './components/BusinessReports';
import ProfileBusinessReport from './components/ProfileBusinessReport';
import BcAuthorization from './components/BcAuthorization';
import Certificates from './components/Certificates';
import IdCard from './components/IdCard';
import ShopBranding from './components/ShopBranding';
import ChangePassword from './components/ChangePassword';
import WalletTopup from './components/WalletTopup';
import FundTransfer from './components/FundTransfer';
import Aeps2FALogin from './components/Aeps2FALogin';
import MoneyTransfer from './components/MoneyTransfer';
import MicroAtm from './components/MicroAtm';
import UpiCashout from './components/UpiCashout';
import Ppi from './components/Ppi';
import ExpressMoneyTransfer from './components/ExpressMoneyTransfer';
import RechargeBillPay from './components/RechargeBillPay';
import QrPayments from './components/QrPayments';
import PosPayments from './components/PosPayments';
import PaymentGateway from './components/PaymentGateway';
import CmsPayment from './components/CmsPayment';
import ValuableServices from './components/ValuableServices';
import Login from './components/Login';

const App: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [currentView, setCurrentView] = useState<AppView>(AppView.DASHBOARD);
  const [selectedCategory, setSelectedCategory] = useState<ServiceCategory>(ServiceCategory.ALL);
  const [activeReportTab, setActiveReportTab] = useState('daily');
  const [initialServiceId, setInitialServiceId] = useState<string>('');

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const toggleTheme = () => setIsDarkMode(!isDarkMode);

  const handleLogin = () => {
    setIsAuthenticated(true);
    setCurrentView(AppView.DASHBOARD);
  };

  const handleNavigate = (view: AppView) => {
    if (view === AppView.LOGIN) {
      setIsAuthenticated(false);
      // Reset view to dashboard for when they log back in
      setCurrentView(AppView.DASHBOARD);
      return;
    }
    setCurrentView(view);
    setInitialServiceId(''); // Reset specific service ID on main nav change
  };

  const handleReportNavigate = (reportType: string) => {
    setCurrentView(AppView.REPORTS);
    setActiveReportTab(reportType);
  };

  const handleServiceSelect = (serviceId: string) => {
    const mapping: Record<string, AppView> = {
      'aeps': AppView.AEPS,
      'adharpay': AppView.AEPS,
      'aeps-deposit': AppView.AEPS,
      'money-transfer': AppView.MONEY_TRANSFER,
      'indo-nepal': AppView.MONEY_TRANSFER,
      'micro-atm': AppView.MICRO_ATM,
      'upi-cashout': AppView.UPI_CASHOUT,
      'ppi': AppView.PPI,
      'move-to-bank': AppView.FUND_TRANSFER,
      'wallet-to-wallet': AppView.FUND_TRANSFER,
      'express-dmt': AppView.EXPRESS_DMT,
      'mobile-recharge': AppView.RECHARGE_BILLS,
      'dth-recharge': AppView.RECHARGE_BILLS,
      'bbps': AppView.RECHARGE_BILLS,
      'electricity': AppView.RECHARGE_BILLS,
      'ott': AppView.RECHARGE_BILLS,
      'gift-card': AppView.RECHARGE_BILLS, 
      'lic': AppView.RECHARGE_BILLS, 
      'fastag': AppView.RECHARGE_BILLS,
      'wallet-load': AppView.WALLET,
      'qr-payments': AppView.QR_PAYMENTS,
      'pos': AppView.POS,
      'pg': AppView.PG,
      'cms': AppView.CMS,
      'travel': AppView.VALUABLE_SERVICES,
      'insurance': AppView.VALUABLE_SERVICES,
      'irctc': AppView.VALUABLE_SERVICES,
      'account-opening': AppView.VALUABLE_SERVICES,
      'credit-card': AppView.VALUABLE_SERVICES,
      'loan': AppView.VALUABLE_SERVICES,
      'products': AppView.VALUABLE_SERVICES,
      'device-mapping': AppView.VALUABLE_SERVICES,
      'drivers': AppView.VALUABLE_SERVICES,
    };

    if (mapping[serviceId]) {
      setInitialServiceId(serviceId);
      setCurrentView(mapping[serviceId]);
    } else {
      console.log(`Service ${serviceId} not mapped to a specific view.`);
    }
  };

  const handleCategoryCardClick = (category: ServiceCategory) => {
      setSelectedCategory(category);
  };

  const filteredServices = selectedCategory === ServiceCategory.ALL
    ? SERVICES
    : SERVICES.filter(s => s.category === selectedCategory);

  const renderContent = () => {
    switch (currentView) {
      case AppView.DASHBOARD:
        return (
            <div className="flex flex-col min-h-full">
               {/* 1. Alert Ticker */}
               <AlertTicker />

               <div className="flex-1 flex flex-col p-6 lg:p-8 gap-8 max-w-7xl mx-auto w-full">
                  
                  {/* 2. Header & Stats Section */}
                  <div className="animate-in fade-in slide-in-from-top-4 duration-500 delay-100">
                      <div className="mb-4 flex items-end justify-between">
                          <div>
                            <h2 className="text-2xl font-bold text-slate-800 dark:text-white tracking-tight">Dashboard</h2>
                            <p className="text-sm text-slate-500 dark:text-slate-400">Welcome back, Manish Mobile Care</p>
                          </div>
                          <span className="text-xs font-bold text-slate-400 bg-slate-100 dark:bg-slate-800 px-3 py-1 rounded-full">{new Date().toDateString()}</span>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                          <StatCard 
                            label="TODAY'S EARNINGS" 
                            value="₹1,245.50" 
                            trend="12%" 
                            trendUp={true} 
                            icon={Wallet} 
                            colorClass="text-emerald-600" 
                            bgClass="bg-emerald-100" 
                          />
                          <StatCard 
                            label="DAILY VOLUME" 
                            value="₹85,400" 
                            trend="4.5%" 
                            trendUp={true} 
                            icon={Activity} 
                            colorClass="text-blue-600" 
                            bgClass="bg-blue-100" 
                          />
                          <StatCard 
                            label="WALLET BALANCE" 
                            value="₹39.17" 
                            icon={CreditCard} 
                            colorClass="text-purple-600" 
                            bgClass="bg-purple-100" 
                          />
                          <PromoCard />
                      </div>
                  </div>

                  {/* 3. Services Section */}
                  <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 delay-200">
                      <div className="mb-4 flex items-center justify-between">
                          <p className="text-sm font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest">Service Categories</p>
                          <Tabs 
                            categories={SERVICE_CATEGORIES} 
                            activeCategory={selectedCategory} 
                            onSelectCategory={setSelectedCategory} 
                          />
                      </div>

                      {/* If All Services is selected, show Category Cards */}
                      {selectedCategory === ServiceCategory.ALL ? (
                          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                              <CategoryCard 
                                  title="Banking Services" 
                                  desc="AEPS, Adharpay, DMT, Micro ATM, UPI" 
                                  icon={Landmark} 
                                  iconColor="text-blue-600" 
                                  iconBg="bg-blue-50 dark:bg-blue-900/30"
                                  onClick={() => handleCategoryCardClick(ServiceCategory.BANKING)}
                              />
                              <CategoryCard 
                                  title="Recharge & Utility" 
                                  desc="Mobile, DTH, BBPS, LIC, FASTag, PAN" 
                                  icon={Smartphone} 
                                  iconColor="text-orange-600" 
                                  iconBg="bg-orange-50 dark:bg-orange-900/30"
                                  onClick={() => handleCategoryCardClick(ServiceCategory.RECHARGE_UTILITY)}
                              />
                              <CategoryCard 
                                  title="Collection Payments" 
                                  desc="QR Payments, POS, Payment Gateway, CMS" 
                                  icon={Fingerprint} 
                                  iconColor="text-purple-600" 
                                  iconBg="bg-purple-50 dark:bg-purple-900/30"
                                  onClick={() => handleCategoryCardClick(ServiceCategory.PAYMENTS)}
                              />
                              <CategoryCard 
                                  title="Valuable Services" 
                                  desc="Travel, Insurance, IRCTC, Loans, Credit Card" 
                                  icon={ShieldCheck} 
                                  iconColor="text-emerald-600" 
                                  iconBg="bg-emerald-50 dark:bg-emerald-900/30"
                                  onClick={() => handleCategoryCardClick(ServiceCategory.VALUABLE)}
                              />
                          </div>
                      ) : (
                          /* Detailed Grid for specific categories */
                          <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 shadow-sm border border-slate-100 dark:border-slate-700">
                              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                                 {filteredServices.map(service => (
                                    <ServiceCard 
                                      key={service.id} 
                                      title={service.title}
                                      icon={service.icon}
                                      color={service.color}
                                      bgColor={service.bgColor}
                                      onClick={() => handleServiceSelect(service.id)} 
                                    />
                                 ))}
                              </div>
                              {filteredServices.length === 0 && (
                                 <div className="text-center py-10 text-slate-400">
                                    <Search className="w-10 h-10 mx-auto mb-2 opacity-30" />
                                    <p>No services available.</p>
                                 </div>
                              )}
                          </div>
                      )}
                  </div>

                  {/* 4. Featured Banner */}
                  <div className="animate-in fade-in slide-in-from-bottom-8 duration-500 delay-300">
                    <FeaturedBanner />
                  </div>
                  
                  <div className="h-8"></div>
               </div>
            </div>
        );
      
      // --- View Routing ---
      case AppView.SETTINGS: return <AccountSettings isDarkMode={isDarkMode} setIsDarkMode={setIsDarkMode} />;
      case AppView.HELP: return <HelpSupport />;
      case AppView.COMMISSION: return <CommissionPlans />;
      case AppView.INVOICES: return <InvoiceHistory />;
      case AppView.REPORTS: return <BusinessReports activeTab={activeReportTab} />;
      case AppView.BUSINESS_REPORT: return <ProfileBusinessReport />;
      case AppView.BC_AUTHORIZATION: return <BcAuthorization />;
      case AppView.CERTIFICATES: return <Certificates />;
      case AppView.ID_CARD: return <IdCard />;
      case AppView.BRANDING: return <ShopBranding />;
      case AppView.CHANGE_PASSWORD: return <ChangePassword />;
      case AppView.WALLET: return <WalletTopup />;
      case AppView.FUND_TRANSFER: return <FundTransfer initialMode={initialServiceId === 'move-to-bank' ? 'bank' : 'main'} onBack={() => handleNavigate(AppView.DASHBOARD)} />;
      case AppView.AEPS: return <Aeps2FALogin serviceType={initialServiceId as any || 'aeps'} onBack={() => handleNavigate(AppView.DASHBOARD)} />;
      case AppView.MONEY_TRANSFER: return <MoneyTransfer serviceType={initialServiceId as any || 'dmt'} onBack={() => handleNavigate(AppView.DASHBOARD)} />;
      case AppView.MICRO_ATM: return <MicroAtm />;
      case AppView.UPI_CASHOUT: return <UpiCashout />;
      case AppView.PPI: return <MoneyTransfer serviceType="ppi" onBack={() => handleNavigate(AppView.DASHBOARD)} />;
      case AppView.EXPRESS_DMT: return <ExpressMoneyTransfer onBack={() => handleNavigate(AppView.DASHBOARD)} />;
      case AppView.RECHARGE_BILLS: return <RechargeBillPay initialService={initialServiceId} />;
      case AppView.QR_PAYMENTS: return <QrPayments />;
      case AppView.POS: return <PosPayments />;
      case AppView.PG: return <PaymentGateway />;
      case AppView.CMS: return <CmsPayment />;
      case AppView.VALUABLE_SERVICES: return <ValuableServices initialService={initialServiceId} />;
      
      default: return <div className="p-10 text-center text-slate-500">Page Under Construction: {currentView}</div>;
    }
  };

  if (!isAuthenticated) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <div className={`flex h-full ${isDarkMode ? 'dark' : ''}`}>
      <Sidebar 
        currentView={currentView} 
        onNavigate={handleNavigate} 
        onReportNavigate={handleReportNavigate}
        activeReportTab={activeReportTab}
      />
      <div className="flex-1 flex flex-col min-w-0 bg-[#f8fafc] dark:bg-slate-900 transition-colors duration-300 relative">
        <Header 
          isDarkMode={isDarkMode} 
          toggleTheme={toggleTheme} 
          onNavigate={handleNavigate}
          onServiceSelect={handleServiceSelect}
        />
        <main className="flex-1 overflow-y-auto overflow-x-hidden relative scroll-smooth custom-scrollbar">
           {renderContent()}
        </main>
      </div>
      <AIAssistant />
    </div>
  );
};

export default App;
