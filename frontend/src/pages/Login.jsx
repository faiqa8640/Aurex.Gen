// import { useState } from "react";
// import { Link, useNavigate } from "react-router-dom";
// import { Layout } from "@/components/layout";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Label } from "@/components/ui/label";
// import { Eye, EyeOff, Mail, Lock, ArrowRight } from "lucide-react";
// import { useAuth } from "@/context/AuthContext";

// const Login = () => {
//   const [showPassword, setShowPassword] = useState(false);
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const { login } = useAuth();
//   const navigate = useNavigate();

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     const success = await login(email, password);
//     if (success) navigate("/");
//   };

//   return (
//     <Layout>
//       <section className="py-16 lg:py-24">
//         <div className="container mx-auto px-4 lg:px-8">
//           <div className="max-w-md mx-auto">
//             <div className="text-center mb-8">
//               <div className="w-16 h-16 mx-auto mb-6 rounded-full border-2 border-primary flex items-center justify-center">
//                 <span className="font-display text-2xl font-semibold">A</span>
//               </div>
//               <h1 className="font-display text-3xl font-semibold text-foreground mb-2">
//                 Welcome Back
//               </h1>
//               <p className="text-muted-foreground">
//                 Login to access your account
//               </p>
//             </div>

//             <div className="bg-card rounded-2xl border border-border p-8">
//               <form onSubmit={handleSubmit} className="space-y-6">
//                 <div className="space-y-2">
//                   <Label htmlFor="email">Email Address</Label>
//                   <div className="relative">
//                     <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
//                     <Input
//                       id="email"
//                       type="email"
//                       placeholder="john@example.com"
//                       value={email}
//                       onChange={(e) => setEmail(e.target.value)}
//                       className="pl-10"
//                       required
//                     />
//                   </div>
//                 </div>

//                 <div className="space-y-2">
//                   <div className="flex items-center justify-between">
//                     <Label htmlFor="password">Password</Label>
//                     <Link
//                       to="/forgot-password"
//                       size="sm"
//                       className="text-sm text-olive hover:underline"
//                     >
//                       Forgot password?
//                     </Link>
//                   </div>
//                   <div className="relative">
//                     <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
//                     <Input
//                       id="password"
//                       type={showPassword ? "text" : "password"}
//                       placeholder="••••••••"
//                       value={password}
//                       onChange={(e) => setPassword(e.target.value)}
//                       className="pl-10 pr-10"
//                       required
//                     />
//                     <button
//                       type="button"
//                       onClick={() => setShowPassword(!showPassword)}
//                       className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
//                     >
//                       {showPassword ? (
//                         <EyeOff className="h-4 w-4" />
//                       ) : (
//                         <Eye className="h-4 w-4" />
//                       )}
//                     </button>
//                   </div>
//                 </div>

//                 <Button type="submit" size="lg" className="w-full">
//                   Login <ArrowRight className="ml-2 h-4 w-4" />
//                 </Button>
//               </form>
//             </div>

//             <p className="text-center text-sm text-muted-foreground mt-8">
//               Don't have an account?{" "}
//               <Link
//                 to="/signup"
//                 className="text-foreground font-medium hover:underline"
//               >
//                 Sign Up
//               </Link>
//             </p>
//           </div>
//         </div>
//       </section>
//     </Layout>
//   );
// };

// export default Login;



import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Layout } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Eye, EyeOff, Mail, Lock, ArrowRight } from "lucide-react";
import { useAuth } from "@/context/AuthContext";

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    // login function now returns userData instead of just a boolean
    const userData = await login(email, password);

    if (userData) {
      // Logic: If admin, go to admin panel. If regular user, go to home.
      if (userData.isAdmin) {
        navigate("/admin");
      } else {
        navigate("/");
      }
    } else {
      // If login fails (wrong password/email)
      alert("Invalid email or password. Please try again.");
    }
  };

  return (
    <Layout>
      <section className="py-16 lg:py-24">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-md mx-auto">
            <div className="text-center mb-8">
              <div className="w-16 h-16 mx-auto mb-6 rounded-full border-2 border-primary flex items-center justify-center">
                <span className="font-display text-2xl font-semibold">A</span>
              </div>
              <h1 className="font-display text-3xl font-semibold text-foreground mb-2">
                Welcome Back
              </h1>
              <p className="text-muted-foreground">
                Login to access your account
              </p>
            </div>

            <div className="bg-card rounded-2xl border border-border p-8">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="email">Email Address</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="email"
                      type="email"
                      placeholder="john@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="pl-10"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="password">Password</Label>
                    <Link
                      to="/forgot-password"
                      className="text-sm text-olive hover:underline"
                    >
                      Forgot password?
                    </Link>
                  </div>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      placeholder="••••••••"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="pl-10 pr-10"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                    >
                      {showPassword ? (
                        <EyeOff className="h-4 w-4" />
                      ) : (
                        <Eye className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                </div>

                <Button type="submit" size="lg" className="w-full">
                  Login <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </form>
            </div>

            <p className="text-center text-sm text-muted-foreground mt-8">
              Don't have an account?{" "}
              <Link
                to="/signup"
                className="text-foreground font-medium hover:underline"
              >
                Sign Up
              </Link>
            </p>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Login;