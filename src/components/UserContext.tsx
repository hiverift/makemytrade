import { createContext, useContext, useState, ReactNode } from "react";

interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  gender?: string;
  country?: string;
  avatar?: string;
  isVerified: boolean;
  tradePoints: number;
  accountType?: "master" | "copier";
  affiliateStatus: "not_joined" | "joined";
  referralCode?: string;
}

interface TradingAccount {
  id: string;
  accountName: string;
  brokerName: string;
  accountId: string;
  accountType: "MT4" | "MT5";
  status: "active" | "inactive" | "pending";
  type: "master" | "copier";
  balance?: number;
}

interface Transaction {
  id: string;
  type: "credit" | "debit";
  amount: number;
  description: string;
  date: string;
  status: "completed" | "pending" | "failed";
}

interface Commission {
  totalAmount: number;
  availableAmount: number;
  pendingAmount: number;
  monthlyIncome: number;
}

interface UserContextType {
  user: User | null;
  tradingAccounts: TradingAccount[];
  transactions: Transaction[];
  commission: Commission;
  isLoggedIn: boolean;
  login: (email: string, password: string) => void;
  logout: () => void;
  register: (userData: Partial<User>) => void;
  addTradingAccount: (account: Omit<TradingAccount, "id">) => void;
  updateUser: (userData: Partial<User>) => void;
  joinAffiliate: (referralCode?: string) => void;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

// Mock data
const mockUser: User = {
  id: "user_123",
  name: "John Smith",
  email: "john.smith@example.com",
  phone: "+1 234 567 8900",
  gender: "Male",
  country: "United States",
  avatar: "",
  isVerified: false,
  tradePoints: 1250,
  accountType: undefined,
  affiliateStatus: "not_joined"
};

const mockTransactions: Transaction[] = [
  {
    id: "txn_001",
    type: "credit",
    amount: 500,
    description: "Commission from copy trades",
    date: "2024-01-15",
    status: "completed"
  },
  {
    id: "txn_002",
    type: "debit",
    amount: 100,
    description: "Trading platform fee",
    date: "2024-01-10",
    status: "completed"
  },
  {
    id: "txn_003",
    type: "credit",
    amount: 750,
    description: "Referral bonus",
    date: "2024-01-05",
    status: "pending"
  }
];

const mockCommission: Commission = {
  totalAmount: 5420.50,
  availableAmount: 3200.00,
  pendingAmount: 2220.50,
  monthlyIncome: 1850.25
};

export function UserProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [tradingAccounts, setTradingAccounts] = useState<TradingAccount[]>([]);
  const [transactions] = useState<Transaction[]>(mockTransactions);
  const [commission] = useState<Commission>(mockCommission);

  const isLoggedIn = user !== null;

  const login = (email: string, password: string) => {
    // Mock login - in real app, this would make API call
    setUser(mockUser);
  };

  const logout = () => {
    setUser(null);
    setTradingAccounts([]);
  };

  const register = (userData: Partial<User>) => {
    // Mock registration
    const newUser: User = {
      ...mockUser,
      ...userData,
      id: `user_${Date.now()}`
    };
    setUser(newUser);
  };

  const addTradingAccount = (accountData: Omit<TradingAccount, "id">) => {
    const newAccount: TradingAccount = {
      ...accountData,
      id: `acc_${Date.now()}`,
      status: "pending"
    };
    setTradingAccounts(prev => [...prev, newAccount]);
    
    // Update user account type if not set
    if (user && !user.accountType) {
      setUser(prev => prev ? { ...prev, accountType: accountData.type } : null);
    }
  };

  const updateUser = (userData: Partial<User>) => {
    setUser(prev => prev ? { ...prev, ...userData } : null);
  };

  const joinAffiliate = (referralCode?: string) => {
    if (user) {
      setUser(prev => prev ? {
        ...prev,
        affiliateStatus: "joined",
        referralCode: `REF_${user.id.slice(-6).toUpperCase()}`
      } : null);
    }
  };

  return (
    <UserContext.Provider value={{
      user,
      tradingAccounts,
      transactions,
      commission,
      isLoggedIn,
      login,
      logout,
      register,
      addTradingAccount,
      updateUser,
      joinAffiliate
    }}>
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  const context = useContext(UserContext);
  if (context === undefined) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
}