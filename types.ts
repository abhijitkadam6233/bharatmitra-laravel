
import { LucideIcon } from 'lucide-react';

export enum ServiceCategory {
  ALL = 'All Services',
  BANKING = 'Banking Services',
  RECHARGE_UTILITY = 'Recharge And Utility Services',
  VALUABLE = 'Valuable Services',
  PAYMENTS = 'Collection Payments',
}

export enum AppView {
  DASHBOARD = 'Dashboard',
  TRANSACTIONS = 'Transactions',
  REPORTS = 'Reports',
  WALLET = 'Wallet',
  SETTINGS = 'Settings',
  HELP = 'Help',
  LOGIN = 'Login',
  COMMISSION = 'Commission',
  INVOICES = 'Invoices',
  BUSINESS_REPORT = 'Business Report',
  FUND_TRANSFER = 'FundTransfer',
  BC_AUTHORIZATION = 'BcAuthorization',
  CERTIFICATES = 'Certificates',
  ID_CARD = 'IdCard',
  BRANDING = 'Branding',
  CHANGE_PASSWORD = 'ChangePassword',
  AEPS = 'Aeps',
  MONEY_TRANSFER = 'MoneyTransfer',
  MICRO_ATM = 'MicroAtm',
  UPI_CASHOUT = 'UpiCashout',
  PPI = 'Ppi',
  EXPRESS_DMT = 'ExpressDmt',
  RECHARGE_BILLS = 'RechargeBills',
  QR_PAYMENTS = 'QrPayments',
  POS = 'Pos',
  PG = 'Pg',
  CMS = 'Cms',
  VALUABLE_SERVICES = 'ValuableServices'
}

export interface ServiceItem {
  id: string;
  title: string;
  icon: LucideIcon;
  category: ServiceCategory;
  color: string;
  bgColor: string;
}

export interface Wallet {
  id: string;
  label: string;
  amount: number;
  icon: LucideIcon;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}