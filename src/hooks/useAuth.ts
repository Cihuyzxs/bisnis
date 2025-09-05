import { useState, useEffect, createContext, useContext } from 'react';
import { useToast } from '@/hooks/use-toast';

interface User {
  id: number;
  name: string;
  email: string;
  username: string;
  password: string;
}

interface SessionUser {
  id: number;
  username: string;
  name: string;
  email: string;
}

interface AuthContextType {
  user: SessionUser | null;
  login: (usernameOrEmail: string, password: string) => Promise<boolean>;
  register: (userData: Omit<User, 'id' | 'password'> & { password: string; confirmPassword: string }) => Promise<boolean>;
  logout: () => void;
  resetPassword: (email: string) => Promise<boolean>;
  updatePassword: (email: string, resetToken: string, newPassword: string) => Promise<boolean>;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Simple hash function for password (Base64 encoding for simulation)
const hashPassword = (password: string): string => {
  return btoa(password + 'bukabisnis_salt');
};

const verifyPassword = (password: string, hashedPassword: string): boolean => {
  return hashPassword(password) === hashedPassword;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const useAuthLogic = () => {
  const [user, setUser] = useState<SessionUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    // Check for existing session
    const sessionUser = localStorage.getItem('bukaBisnis_sessionUser');
    if (sessionUser) {
      try {
        setUser(JSON.parse(sessionUser));
      } catch (error) {
        localStorage.removeItem('bukaBisnis_sessionUser');
      }
    }
    setIsLoading(false);
  }, []);

  const login = async (usernameOrEmail: string, password: string): Promise<boolean> => {
    setIsLoading(true);
    
    try {
      const usersData = localStorage.getItem('bukaBisnis_users');
      const users: User[] = usersData ? JSON.parse(usersData) : [];
      
      const foundUser = users.find(u => 
        (u.username === usernameOrEmail || u.email === usernameOrEmail) &&
        verifyPassword(password, u.password)
      );

      if (foundUser) {
        const sessionUser: SessionUser = {
          id: foundUser.id,
          username: foundUser.username,
          name: foundUser.name,
          email: foundUser.email
        };
        
        setUser(sessionUser);
        localStorage.setItem('bukaBisnis_sessionUser', JSON.stringify(sessionUser));
        
        toast({
          title: "Login Berhasil!",
          description: `Selamat datang kembali, ${foundUser.name}!`,
        });
        
        setIsLoading(false);
        return true;
      } else {
        toast({
          title: "Login Gagal",
          description: "Username/Email atau password salah",
          variant: "destructive",
        });
        setIsLoading(false);
        return false;
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Terjadi kesalahan saat login",
        variant: "destructive",
      });
      setIsLoading(false);
      return false;
    }
  };

  const register = async (userData: Omit<User, 'id' | 'password'> & { password: string; confirmPassword: string }): Promise<boolean> => {
    setIsLoading(true);
    
    try {
      // Validation
      if (!userData.email || !userData.name || !userData.username || !userData.password) {
        toast({
          title: "Validasi Gagal",
          description: "Semua field harus diisi",
          variant: "destructive",
        });
        setIsLoading(false);
        return false;
      }

      if (!userData.email.includes('@')) {
        toast({
          title: "Validasi Gagal",
          description: "Format email tidak valid",
          variant: "destructive",
        });
        setIsLoading(false);
        return false;
      }

      if (userData.password.length < 6) {
        toast({
          title: "Validasi Gagal",
          description: "Password minimal 6 karakter",
          variant: "destructive",
        });
        setIsLoading(false);
        return false;
      }

      if (userData.password !== userData.confirmPassword) {
        toast({
          title: "Validasi Gagal",
          description: "Password dan konfirmasi password tidak sama",
          variant: "destructive",
        });
        setIsLoading(false);
        return false;
      }

      const usersData = localStorage.getItem('bukaBisnis_users');
      const users: User[] = usersData ? JSON.parse(usersData) : [];
      
      // Check if username or email already exists
      const existingUser = users.find(u => u.username === userData.username || u.email === userData.email);
      if (existingUser) {
        toast({
          title: "Registrasi Gagal",
          description: "Username atau email sudah terdaftar",
          variant: "destructive",
        });
        setIsLoading(false);
        return false;
      }

      const newUser: User = {
        id: users.length > 0 ? Math.max(...users.map(u => u.id)) + 1 : 1,
        name: userData.name,
        email: userData.email,
        username: userData.username,
        password: hashPassword(userData.password)
      };

      users.push(newUser);
      localStorage.setItem('bukaBisnis_users', JSON.stringify(users));
      
      toast({
        title: "Registrasi Berhasil!",
        description: "Akun Anda telah dibuat. Silakan login.",
      });
      
      setIsLoading(false);
      return true;
    } catch (error) {
      toast({
        title: "Error",
        description: "Terjadi kesalahan saat registrasi",
        variant: "destructive",
      });
      setIsLoading(false);
      return false;
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('bukaBisnis_sessionUser');
    toast({
      title: "Logout Berhasil",
      description: "Anda telah keluar dari akun",
    });
  };

  const resetPassword = async (email: string): Promise<boolean> => {
    try {
      const usersData = localStorage.getItem('bukaBisnis_users');
      const users: User[] = usersData ? JSON.parse(usersData) : [];
      
      const foundUser = users.find(u => u.email === email);
      if (foundUser) {
        const resetToken = Math.random().toString(36).substring(2, 15);
        const resetData = {
          email,
          token: resetToken,
          expires: Date.now() + 3600000 // 1 hour
        };
        
        localStorage.setItem('bukaBisnis_passwordReset', JSON.stringify(resetData));
        
        toast({
          title: "Link Reset Dikirim",
          description: `Link reset password telah dikirim ke ${email}. Token: ${resetToken}`,
        });
        
        return true;
      } else {
        toast({
          title: "Email Tidak Ditemukan",
          description: "Email tidak terdaftar di sistem",
          variant: "destructive",
        });
        return false;
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Terjadi kesalahan saat reset password",
        variant: "destructive",
      });
      return false;
    }
  };

  const updatePassword = async (email: string, resetToken: string, newPassword: string): Promise<boolean> => {
    try {
      const resetData = localStorage.getItem('bukaBisnis_passwordReset');
      if (!resetData) {
        toast({
          title: "Token Tidak Valid",
          description: "Token reset tidak ditemukan",
          variant: "destructive",
        });
        return false;
      }

      const { email: storedEmail, token: storedToken, expires } = JSON.parse(resetData);
      
      if (storedEmail !== email || storedToken !== resetToken || Date.now() > expires) {
        toast({
          title: "Token Tidak Valid",
          description: "Token reset tidak valid atau sudah kadaluarsa",
          variant: "destructive",
        });
        return false;
      }

      const usersData = localStorage.getItem('bukaBisnis_users');
      const users: User[] = usersData ? JSON.parse(usersData) : [];
      
      const userIndex = users.findIndex(u => u.email === email);
      if (userIndex !== -1) {
        users[userIndex].password = hashPassword(newPassword);
        localStorage.setItem('bukaBisnis_users', JSON.stringify(users));
        localStorage.removeItem('bukaBisnis_passwordReset');
        
        toast({
          title: "Password Berhasil Diubah",
          description: "Password Anda telah diperbarui",
        });
        
        return true;
      }
      
      return false;
    } catch (error) {
      toast({
        title: "Error",
        description: "Terjadi kesalahan saat mengubah password",
        variant: "destructive",
      });
      return false;
    }
  };

  return {
    user,
    login,
    register,
    logout,
    resetPassword,
    updatePassword,
    isLoading
  };
};

export { AuthContext };