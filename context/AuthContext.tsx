import React, { createContext, useContext, useState, useEffect } from 'react';

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  address?: string;
  city?: string;
}

interface AuthContextType {
  user: User | null;
  isAuthModalOpen: boolean;
  setIsAuthModalOpen: (open: boolean) => void;
  login: (email: string, pass: string) => boolean;
  register: (data: { name: string; email: string; phone: string; address?: string; password: string }) => User;
  demoLogin: () => void;
  logout: () => void;
  updateProfile: (data: Partial<User>) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);

  // Load logged in user on mount
  useEffect(() => {
    const savedUser = localStorage.getItem('rouge_active_user');
    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser));
      } catch (e) {
        console.error('Error loading user from localStorage', e);
      }
    }
  }, []);

  // Sync user state to localStorage
  const saveActiveUser = (userData: User | null) => {
    setUser(userData);
    if (userData) {
      localStorage.setItem('rouge_active_user', JSON.stringify(userData));
    } else {
      localStorage.removeItem('rouge_active_user');
    }
  };

  const login = (email: string, _pass: string): boolean => {
    const usersRaw = localStorage.getItem('rouge_registered_users');
    let registeredUsers: Array<User & { password?: string }> = [];
    if (usersRaw) {
      try {
        registeredUsers = JSON.parse(usersRaw);
      } catch (e) {
        console.error(e);
      }
    }

    const found = registeredUsers.find(u => u.email.toLowerCase() === email.toLowerCase());
    if (found) {
      const { password, ...userObj } = found;
      saveActiveUser(userObj);
      setIsAuthModalOpen(false);
      return true;
    }

    // If not found in registered users, create a quick session user
    const newUser: User = {
      id: 'user_' + Date.now(),
      name: email.split('@')[0] || 'Cliente Rouge',
      email: email,
      phone: '+244 923 456 789',
      address: 'Talatona, Luanda',
      city: 'Luanda'
    };
    saveActiveUser(newUser);
    setIsAuthModalOpen(false);
    return true;
  };

  const register = (data: { name: string; email: string; phone: string; address?: string; password: string }): User => {
    const newUser: User = {
      id: 'user_' + Date.now(),
      name: data.name,
      email: data.email,
      phone: data.phone,
      address: data.address || 'Luanda, Angola',
      city: 'Luanda'
    };

    // Save into list of users in local storage
    const usersRaw = localStorage.getItem('rouge_registered_users');
    let registeredUsers: any[] = [];
    if (usersRaw) {
      try { registeredUsers = JSON.parse(usersRaw); } catch (e) {}
    }
    registeredUsers.push({ ...newUser, password: data.password });
    localStorage.setItem('rouge_registered_users', JSON.stringify(registeredUsers));

    saveActiveUser(newUser);
    setIsAuthModalOpen(false);
    return newUser;
  };

  const demoLogin = () => {
    const demoUser: User = {
      id: 'user_demo_vip',
      name: 'Ana Maria Silva',
      email: 'ana.silva@rouge.ao',
      phone: '+244 923 112 233',
      address: 'Condomínio Miramar, Apto 4B, Luanda',
      city: 'Luanda'
    };
    saveActiveUser(demoUser);
    setIsAuthModalOpen(false);
  };

  const logout = () => {
    saveActiveUser(null);
  };

  const updateProfile = (data: Partial<User>) => {
    if (!user) return;
    const updated = { ...user, ...data };
    saveActiveUser(updated);
  };

  return (
    <AuthContext.Provider value={{
      user,
      isAuthModalOpen,
      setIsAuthModalOpen,
      login,
      register,
      demoLogin,
      logout,
      updateProfile
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
};
