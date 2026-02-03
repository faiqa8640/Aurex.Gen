// import { useState } from "react";
// import { useParams, useNavigate } from "react-router-dom";
// import { Layout } from "@/components/layout";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Label } from "@/components/ui/label";
// import { useAuth } from "@/context/AuthContext";

// const ResetPassword = () => {
//   const { token } = useParams();
//   const [password, setPassword] = useState("");
//   const { resetPassword } = useAuth();
//   const navigate = useNavigate();

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     const success = await resetPassword(token, password);
//     if (success) navigate("/login");
//   };

//   return (
//     <Layout>
//       <section className="py-16 lg:py-24">
//         <div className="container mx-auto px-4 max-w-md">
//           <div className="bg-card rounded-2xl border p-8">
//             <h1 className="text-2xl font-semibold mb-6">Set New Password</h1>
//             <form onSubmit={handleSubmit} className="space-y-6">
//               <div className="space-y-2">
//                 <Label>New Password</Label>
//                 <Input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
//               </div>
//               <Button type="submit" className="w-full">Reset Password</Button>
//             </form>
//           </div>
//         </div>
//       </section>
//     </Layout>
//   );
// };
// export default ResetPassword;

import { useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { Layout } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuth } from "@/context/AuthContext";
import { Lock, ArrowLeft, CheckCircle2 } from "lucide-react";
import { toast } from "sonner";

const ResetPassword = () => {
  const { token } = useParams();
  const navigate = useNavigate();
  const { resetPassword } = useAuth();
  
  const [formData, setFormData] = useState({
    password: "",
    confirmPassword: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validation: Check if passwords match
    if (formData.password !== formData.confirmPassword) {
      toast.error("Passwords do not match!");
      return;
    }

    // Validation: Length check
    if (formData.password.length < 6) {
      toast.error("Password must be at least 6 characters long.");
      return;
    }

    const success = await resetPassword(token, formData.password);
    if (success) {
      // Small delay before redirecting so they see the success message
      setTimeout(() => navigate("/login"), 2000);
    }
  };

  return (
    <Layout>
      <section className="py-16 lg:py-24">
        <div className="container mx-auto px-4 max-w-md">
          <div className="text-center mb-8">
            <h1 className="font-display text-3xl font-semibold text-foreground mb-2">Set New Password</h1>
            <p className="text-muted-foreground">Please enter and confirm your new secure password.</p>
          </div>

          <div className="bg-card rounded-2xl border border-border p-8 shadow-sm">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="password">New Password</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input 
                    id="password" 
                    type="password" 
                    placeholder="••••••••" 
                    value={formData.password}
                    onChange={(e) => setFormData({...formData, password: e.target.value})}
                    className="pl-10" 
                    required 
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="confirmPassword">Confirm New Password</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input 
                    id="confirmPassword" 
                    type="password" 
                    placeholder="••••••••" 
                    value={formData.confirmPassword}
                    onChange={(e) => setFormData({...formData, confirmPassword: e.target.value})}
                    className="pl-10" 
                    required 
                  />
                </div>
                {formData.confirmPassword && formData.password === formData.confirmPassword && (
                  <p className="text-xs text-green-600 flex items-center mt-1">
                    <CheckCircle2 className="h-3 w-3 mr-1" /> Passwords match
                  </p>
                )}
              </div>

              <Button type="submit" size="lg" className="w-full">
                Reset Password
              </Button>
            </form>
          </div>

          <div className="mt-8 text-center">
            <Link to="/login" className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground">
              <ArrowLeft className="mr-2 h-4 w-4" /> Back to Login
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default ResetPassword;