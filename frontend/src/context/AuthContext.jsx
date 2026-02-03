
// import { createContext, useState, useContext, useEffect } from 'react';
// import { toast } from "sonner";

// const AuthContext = createContext();

// export const AuthProvider = ({ children }) => {
//   const [user, setUser] = useState(null);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const userInfo = localStorage.getItem('userInfo');
//     if (userInfo) setUser(JSON.parse(userInfo));
//     setLoading(false);
//   }, []);

//   const login = async (email, password) => {
//     try {
//       const response = await fetch('http://localhost:5000/api/users/login', {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify({ email, password }),
//       });
//       const data = await response.json();
//       if (!response.ok) throw new Error(data.message || 'Login failed');
//       setUser(data);
//       localStorage.setItem('userInfo', JSON.stringify(data));
//       toast.success(`Welcome back, ${data.name}!`);
//       return true;
//     } catch (error) {
//       toast.error(error.message);
//       return false;
//     }
//   };

//   const signup = async (firstName, lastName, email, password) => {
//     try {
//       const name = `${firstName} ${lastName}`;
//       const response = await fetch('http://localhost:5000/api/users', {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify({ name, email, password }),
//       });
//       const data = await response.json();
//       if (!response.ok) throw new Error(data.message || 'Signup failed');
//       setUser(data);
//       localStorage.setItem('userInfo', JSON.stringify(data));
//       toast.success("Account created successfully!");
//       return true;
//     } catch (error) {
//       toast.error(error.message);
//       return false;
//     }
//   };

//   // New Forgot Password Method
//   const forgotPassword = async (email) => {
//     try {
//       const response = await fetch('http://localhost:5000/api/users/forgot-password', {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify({ email }),
//       });
//       const data = await response.json();
//       if (!response.ok) throw new Error(data.message);
//       toast.success("Reset link sent to your email!");
//       return true;
//     } catch (error) {
//       toast.error(error.message);
//       return false;
//     }
//   };

//   // New Reset Password Method
//   const resetPassword = async (token, password) => {
//     try {
//       const response = await fetch('http://localhost:5000/api/users/reset-password', {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify({ token, password }),
//       });
//       const data = await response.json();
//       if (!response.ok) throw new Error(data.message);
//       toast.success("Password changed! You can now log in.");
//       return true;
//     } catch (error) {
//       toast.error(error.message);
//       return false;
//     }
//   };

//   const logout = () => {
//     setUser(null);
//     localStorage.removeItem('userInfo');
//     toast.info("Logged out");
//   };

//   return (
//     <AuthContext.Provider value={{ user, login, signup, forgotPassword, resetPassword, logout, loading }}>
//       {children}
//     </AuthContext.Provider>
//   );
// };

// export const useAuth = () => useContext(AuthContext);

import { createContext, useState, useContext, useEffect } from 'react';
import { toast } from "sonner";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const userInfo = localStorage.getItem('userInfo');
    if (userInfo) setUser(JSON.parse(userInfo));
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    try {
      const response = await fetch('http://localhost:5000/api/users/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Login failed');
      
      setUser(data);
      localStorage.setItem('userInfo', JSON.stringify(data));
      toast.success(`Welcome back, ${data.name}!`);
      
      // CRITICAL CHANGE: Return data instead of true 
      // so Login.jsx can see if user is an admin
      return data; 
    } catch (error) {
      toast.error(error.message);
      return null;
    }
  };

  const signup = async (firstName, lastName, email, password) => {
    try {
      const name = `${firstName} ${lastName}`;
      const response = await fetch('http://localhost:5000/api/users', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Signup failed');
      setUser(data);
      localStorage.setItem('userInfo', JSON.stringify(data));
      toast.success("Account created successfully!");
      return data;
    } catch (error) {
      toast.error(error.message);
      return null;
    }
  };

  const forgotPassword = async (email) => {
    try {
      const response = await fetch('http://localhost:5000/api/users/forgot-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message);
      toast.success("Reset link sent to your email!");
      return true;
    } catch (error) {
      toast.error(error.message);
      return false;
    }
  };

  const resetPassword = async (token, password) => {
    try {
      const response = await fetch('http://localhost:5000/api/users/reset-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token, password }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message);
      toast.success("Password changed! You can now log in.");
      return true;
    } catch (error) {
      toast.error(error.message);
      return false;
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('userInfo');
    toast.info("Logged out");
  };

  return (
    <AuthContext.Provider value={{ user, login, signup, forgotPassword, resetPassword, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);