// import { useState } from "react";
// import { Link } from "react-router-dom";
// import {
//   LayoutDashboard,
//   Package,
//   ShoppingCart,
//   Users,
//   Settings,
//   LogOut,
//   Menu,
//   Bell,
//   Search,
//   DollarSign,
//   Eye,
//   ArrowUpRight,
//   ArrowDownRight,
//   MoreHorizontal,
//   Plus,
//   Edit,
//   Trash2,
// } from "lucide-react";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Badge } from "@/components/ui/badge";
// import {
//   Table,
//   TableBody,
//   TableCell,
//   TableHead,
//   TableHeader,
//   TableRow,
// } from "@/components/ui/table";
// import {
//   DropdownMenu,
//   DropdownMenuContent,
//   DropdownMenuItem,
//   DropdownMenuTrigger,
// } from "@/components/ui/dropdown-menu";
// import { cn } from "@/lib/utils";

// const AdminDashboard = () => {
//   const [isSidebarOpen, setIsSidebarOpen] = useState(false);
//   const [activeTab, setActiveTab] = useState("dashboard");

//   const sidebarLinks = [
//     { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
//     { id: "products", label: "Products", icon: Package },
//     { id: "orders", label: "Orders", icon: ShoppingCart },
//     { id: "customers", label: "Customers", icon: Users },
//     { id: "settings", label: "Settings", icon: Settings },
//   ];

//   const stats = [
//     {
//       label: "Total Revenue",
//       value: "$124,592",
//       change: "+12.5%",
//       isPositive: true,
//       icon: DollarSign,
//     },
//     {
//       label: "Total Orders",
//       value: "1,482",
//       change: "+8.2%",
//       isPositive: true,
//       icon: ShoppingCart,
//     },
//     {
//       label: "Total Products",
//       value: "386",
//       change: "+3.1%",
//       isPositive: true,
//       icon: Package,
//     },
//     {
//       label: "Site Visitors",
//       value: "28,493",
//       change: "-2.4%",
//       isPositive: false,
//       icon: Eye,
//     },
//   ];

//   const recentOrders = [
//     {
//       id: "ORD-001",
//       customer: "Victoria Sterling",
//       email: "victoria@email.com",
//       product: "Celestial Diamond Pendant",
//       amount: "$1,299",
//       status: "Completed",
//       date: "Jan 28, 2024",
//     },
//     {
//       id: "ORD-002",
//       customer: "Alexander Mitchell",
//       email: "alex@email.com",
//       product: "Golden Serpent Bracelet",
//       amount: "$899",
//       status: "Processing",
//       date: "Jan 28, 2024",
//     },
//     {
//       id: "ORD-003",
//       customer: "Isabella Chen",
//       email: "isabella@email.com",
//       product: "Eternal Love Ring",
//       amount: "$2,499",
//       status: "Pending",
//       date: "Jan 27, 2024",
//     },
//     {
//       id: "ORD-004",
//       customer: "James Wilson",
//       email: "james@email.com",
//       product: "Pearl Drop Earrings",
//       amount: "$649",
//       status: "Completed",
//       date: "Jan 27, 2024",
//     },
//     {
//       id: "ORD-005",
//       customer: "Emma Davis",
//       email: "emma@email.com",
//       product: "Diamond Halo Pendant",
//       amount: "$1,899",
//       status: "Shipped",
//       date: "Jan 26, 2024",
//     },
//   ];

//   const products = [
//     {
//       id: "1",
//       name: "Celestial Diamond Pendant",
//       category: "Pendant",
//       price: "$1,299",
//       stock: 24,
//       image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=100&auto=format&fit=crop&q=80",
//     },
//     {
//       id: "2",
//       name: "Golden Serpent Bracelet",
//       category: "Bracelet",
//       price: "$899",
//       stock: 18,
//       image: "https://images.unsplash.com/photo-1573408301185-9146fe634ad0?w=100&auto=format&fit=crop&q=80",
//     },
//     {
//       id: "3",
//       name: "Eternal Love Ring",
//       category: "Ring",
//       price: "$2,499",
//       stock: 12,
//       image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=100&auto=format&fit=crop&q=80",
//     },
//     {
//       id: "4",
//       name: "Pearl Drop Earrings",
//       category: "Earring",
//       price: "$649",
//       stock: 32,
//       image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=100&auto=format&fit=crop&q=80",
//     },
//   ];

//   const getStatusColor = (status) => {
//     switch (status) {
//       case "Completed":
//         return "bg-green-100 text-green-800";
//       case "Processing":
//         return "bg-blue-100 text-blue-800";
//       case "Pending":
//         return "bg-yellow-100 text-yellow-800";
//       case "Shipped":
//         return "bg-purple-100 text-purple-800";
//       default:
//         return "bg-gray-100 text-gray-800";
//     }
//   };

//   return (
//     <div className="min-h-screen bg-background">
//       {/* Sidebar Overlay */}
//       <div
//         className={cn(
//           "fixed inset-0 bg-foreground/50 z-40 lg:hidden transition-opacity duration-300",
//           isSidebarOpen ? "opacity-100" : "opacity-0 pointer-events-none"
//         )}
//         onClick={() => setIsSidebarOpen(false)}
//       />

//       {/* Sidebar */}
//       <aside
//         className={cn(
//           "fixed top-0 left-0 h-full w-64 bg-card border-r border-border z-50 transform transition-transform duration-300 lg:translate-x-0",
//           isSidebarOpen ? "translate-x-0" : "-translate-x-full"
//         )}
//       >
//         <div className="flex flex-col h-full">
//           {/* Logo */}
//           <div className="p-6 border-b border-border">
//             <Link to="/" className="flex items-center gap-3">
//               <div className="w-10 h-10 rounded-full border-2 border-primary flex items-center justify-center">
//                 <span className="font-display text-lg font-semibold">A</span>
//               </div>
//               <div>
//                 <h1 className="font-display text-lg font-semibold">
//                   Aurex<span className="text-olive">.gen</span>
//                 </h1>
//                 <p className="text-[10px] uppercase tracking-wider text-muted-foreground">
//                   Admin Panel
//                 </p>
//               </div>
//             </Link>
//           </div>

//           {/* Navigation */}
//           <nav className="flex-1 p-4 space-y-1">
//             {sidebarLinks.map((link) => (
//               <button
//                 key={link.id}
//                 onClick={() => setActiveTab(link.id)}
//                 className={cn(
//                   "w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors",
//                   activeTab === link.id
//                     ? "bg-primary text-primary-foreground"
//                     : "text-muted-foreground hover:bg-muted hover:text-foreground"
//                 )}
//               >
//                 <link.icon className="h-5 w-5" />
//                 {link.label}
//               </button>
//             ))}
//           </nav>

//           {/* Footer */}
//           <div className="p-4 border-t border-border">
//             <Link to="/">
//               <Button variant="ghost" className="w-full justify-start text-muted-foreground">
//                 <LogOut className="h-5 w-5 mr-3" />
//                 Back to Store
//               </Button>
//             </Link>
//           </div>
//         </div>
//       </aside>

//       {/* Main Content */}
//       <div className="lg:pl-64">
//         {/* Header */}
//         <header className="sticky top-0 bg-card/95 backdrop-blur-md border-b border-border z-30">
//           <div className="flex items-center justify-between px-4 lg:px-8 py-4">
//             <div className="flex items-center gap-4">
//               <Button
//                 variant="ghost"
//                 size="icon"
//                 className="lg:hidden"
//                 onClick={() => setIsSidebarOpen(true)}
//               >
//                 <Menu className="h-5 w-5" />
//               </Button>
//               <div className="hidden sm:block relative w-64">
//                 <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
//                 <Input placeholder="Search..." className="pl-10" />
//               </div>
//             </div>
//             <div className="flex items-center gap-4">
//               <Button variant="ghost" size="icon" className="relative">
//                 <Bell className="h-5 w-5" />
//                 <span className="absolute -top-1 -right-1 w-4 h-4 bg-destructive text-destructive-foreground text-[10px] rounded-full flex items-center justify-center">
//                   3
//                 </span>
//               </Button>
//               <div className="flex items-center gap-3">
//                 <div className="w-9 h-9 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-medium">
//                   AD
//                 </div>
//                 <div className="hidden sm:block">
//                   <p className="text-sm font-medium">Admin User</p>
//                   <p className="text-xs text-muted-foreground">admin@aurex.gen</p>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </header>

//         {/* Page Content */}
//         <main className="p-4 lg:p-8">
//           {activeTab === "dashboard" && (
//             <div className="space-y-8">
//               <div>
//                 <h1 className="font-display text-2xl lg:text-3xl font-semibold text-foreground">
//                   Dashboard
//                 </h1>
//                 <p className="text-muted-foreground">
//                   Welcome back! Here's an overview of your store.
//                 </p>
//               </div>

//               {/* Stats Grid */}
//               <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
//                 {stats.map((stat, index) => (
//                   <div
//                     key={stat.label}
//                     className="p-6 bg-card rounded-xl border border-border animate-fade-in-up"
//                     style={{ animationDelay: `${index * 100}ms` }}
//                   >
//                     <div className="flex items-center justify-between mb-4">
//                       <div className="w-12 h-12 rounded-lg bg-muted flex items-center justify-center">
//                         <stat.icon className="h-6 w-6 text-olive" />
//                       </div>
//                       <span
//                         className={cn(
//                           "flex items-center text-sm font-medium",
//                           stat.isPositive ? "text-green-600" : "text-red-600"
//                         )}
//                       >
//                         {stat.isPositive ? (
//                           <ArrowUpRight className="h-4 w-4 mr-1" />
//                         ) : (
//                           <ArrowDownRight className="h-4 w-4 mr-1" />
//                         )}
//                         {stat.change}
//                       </span>
//                     </div>
//                     <p className="font-display text-2xl font-semibold text-foreground">
//                       {stat.value}
//                     </p>
//                     <p className="text-sm text-muted-foreground">{stat.label}</p>
//                   </div>
//                 ))}
//               </div>

//               {/* Recent Orders */}
//               <div className="bg-card rounded-xl border border-border">
//                 <div className="flex items-center justify-between p-6 border-b border-border">
//                   <h2 className="font-display text-lg font-semibold">
//                     Recent Orders
//                   </h2>
//                   <Button variant="outline" size="sm">
//                     View All
//                   </Button>
//                 </div>
//                 <div className="overflow-x-auto">
//                   <Table>
//                     <TableHeader>
//                       <TableRow>
//                         <TableHead>Order ID</TableHead>
//                         <TableHead>Customer</TableHead>
//                         <TableHead className="hidden md:table-cell">Product</TableHead>
//                         <TableHead>Amount</TableHead>
//                         <TableHead>Status</TableHead>
//                         <TableHead className="hidden sm:table-cell">Date</TableHead>
//                         <TableHead></TableHead>
//                       </TableRow>
//                     </TableHeader>
//                     <TableBody>
//                       {recentOrders.map((order) => (
//                         <TableRow key={order.id}>
//                           <TableCell className="font-medium">{order.id}</TableCell>
//                           <TableCell>
//                             <div>
//                               <p className="font-medium">{order.customer}</p>
//                               <p className="text-xs text-muted-foreground">
//                                 {order.email}
//                               </p>
//                             </div>
//                           </TableCell>
//                           <TableCell className="hidden md:table-cell">
//                             {order.product}
//                           </TableCell>
//                           <TableCell className="font-medium">{order.amount}</TableCell>
//                           <TableCell>
//                             <Badge className={getStatusColor(order.status)}>
//                               {order.status}
//                             </Badge>
//                           </TableCell>
//                           <TableCell className="hidden sm:table-cell text-muted-foreground">
//                             {order.date}
//                           </TableCell>
//                           <TableCell>
//                             <DropdownMenu>
//                               <DropdownMenuTrigger asChild>
//                                 <Button variant="ghost" size="icon">
//                                   <MoreHorizontal className="h-4 w-4" />
//                                 </Button>
//                               </DropdownMenuTrigger>
//                               <DropdownMenuContent align="end">
//                                 <DropdownMenuItem>View Details</DropdownMenuItem>
//                                 <DropdownMenuItem>Update Status</DropdownMenuItem>
//                                 <DropdownMenuItem className="text-destructive">
//                                   Cancel Order
//                                 </DropdownMenuItem>
//                               </DropdownMenuContent>
//                             </DropdownMenu>
//                           </TableCell>
//                         </TableRow>
//                       ))}
//                     </TableBody>
//                   </Table>
//                 </div>
//               </div>
//             </div>
//           )}

//           {/* Products Tab */}
//           {activeTab === "products" && (
//             <div className="space-y-8">
//               <div className="flex items-center justify-between">
//                 <div>
//                   <h1 className="font-display text-2xl lg:text-3xl font-semibold text-foreground">
//                     Products
//                   </h1>
//                   <p className="text-muted-foreground">
//                     Manage your product catalog
//                   </p>
//                 </div>
//                 <Button>
//                   <Plus className="h-4 w-4 mr-2" />
//                   Add Product
//                 </Button>
//               </div>

//               <div className="bg-card rounded-xl border border-border overflow-hidden">
//                 <Table>
//                   <TableHeader>
//                     <TableRow>
//                       <TableHead>Product</TableHead>
//                       <TableHead>Category</TableHead>
//                       <TableHead>Price</TableHead>
//                       <TableHead>Stock</TableHead>
//                       <TableHead></TableHead>
//                     </TableRow>
//                   </TableHeader>
//                   <TableBody>
//                     {products.map((product) => (
//                       <TableRow key={product.id}>
//                         <TableCell>
//                           <div className="flex items-center gap-3">
//                             <img
//                               src={product.image}
//                               alt={product.name}
//                               className="w-12 h-12 rounded-lg object-cover"
//                             />
//                             <span className="font-medium">{product.name}</span>
//                           </div>
//                         </TableCell>
//                         <TableCell>{product.category}</TableCell>
//                         <TableCell className="font-medium">{product.price}</TableCell>
//                         <TableCell>
//                           <Badge
//                             variant={product.stock > 20 ? "default" : "destructive"}
//                           >
//                             {product.stock} in stock
//                           </Badge>
//                         </TableCell>
//                         <TableCell>
//                           <div className="flex items-center gap-2">
//                             <Button variant="ghost" size="icon">
//                               <Edit className="h-4 w-4" />
//                             </Button>
//                             <Button variant="ghost" size="icon" className="text-destructive">
//                               <Trash2 className="h-4 w-4" />
//                             </Button>
//                           </div>
//                         </TableCell>
//                       </TableRow>
//                     ))}
//                   </TableBody>
//                 </Table>
//               </div>
//             </div>
//           )}

//           {/* Orders Tab - Reuses same table as dashboard */}
//           {activeTab === "orders" && (
//             <div className="space-y-8">
//               <div>
//                 <h1 className="font-display text-2xl lg:text-3xl font-semibold text-foreground">
//                   Orders
//                 </h1>
//                 <p className="text-muted-foreground">
//                   Manage customer orders
//                 </p>
//               </div>
//               {/* Table logic repeated or abstracted */}
//               <div className="bg-card rounded-xl border border-border overflow-hidden">
//                 <Table>
//                   <TableHeader>
//                     <TableRow>
//                       <TableHead>Order ID</TableHead>
//                       <TableHead>Customer</TableHead>
//                       <TableHead className="hidden md:table-cell">Product</TableHead>
//                       <TableHead>Amount</TableHead>
//                       <TableHead>Status</TableHead>
//                       <TableHead className="hidden sm:table-cell">Date</TableHead>
//                       <TableHead></TableHead>
//                     </TableRow>
//                   </TableHeader>
//                   <TableBody>
//                     {recentOrders.map((order) => (
//                       <TableRow key={order.id}>
//                         <TableCell className="font-medium">{order.id}</TableCell>
//                         <TableCell>
//                           <div>
//                             <p className="font-medium">{order.customer}</p>
//                             <p className="text-xs text-muted-foreground">{order.email}</p>
//                           </div>
//                         </TableCell>
//                         <TableCell className="hidden md:table-cell">{order.product}</TableCell>
//                         <TableCell className="font-medium">{order.amount}</TableCell>
//                         <TableCell>
//                           <Badge className={getStatusColor(order.status)}>{order.status}</Badge>
//                         </TableCell>
//                         <TableCell className="hidden sm:table-cell text-muted-foreground">{order.date}</TableCell>
//                         <TableCell>
//                           <Button variant="ghost" size="icon"><MoreHorizontal className="h-4 w-4" /></Button>
//                         </TableCell>
//                       </TableRow>
//                     ))}
//                   </TableBody>
//                 </Table>
//               </div>
//             </div>
//           )}

//           {/* Customers & Settings - Simplified views */}
//           {activeTab === "customers" && (
//             <div className="space-y-8">
//               <h1 className="font-display text-2xl lg:text-3xl font-semibold text-foreground">Customers</h1>
//               <div className="bg-card rounded-xl border border-border p-12 text-center">
//                 <Users className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
//                 <h3 className="font-display text-lg font-semibold mb-2">Customer Management</h3>
//                 <p className="text-muted-foreground">Customer data will appear here once connected to the backend.</p>
//               </div>
//             </div>
//           )}

//           {activeTab === "settings" && (
//             <div className="space-y-8">
//               <h1 className="font-display text-2xl lg:text-3xl font-semibold text-foreground">Settings</h1>
//               <div className="bg-card rounded-xl border border-border p-12 text-center">
//                 <Settings className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
//                 <h3 className="font-display text-lg font-semibold mb-2">Store Settings</h3>
//                 <p className="text-muted-foreground">Configure your store preferences and integrations.</p>
//               </div>
//             </div>
//           )}
//         </main>
//       </div>
//     </div>
//   );
// };

// export default AdminDashboard;




























// import { useState, useEffect } from "react";
// import { Link, useNavigate } from "react-router-dom";
// import axios from "axios";
// import { 
//   LayoutDashboard, Package, ShoppingCart, Users, Settings, LogOut, Menu, Bell, Search, DollarSign, Eye, ArrowUpRight, ArrowDownRight, MoreHorizontal, Plus, Edit, Trash2 
// } from "lucide-react";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Badge } from "@/components/ui/badge";
// import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
// import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
// import { cn } from "@/lib/utils";

// const AdminDashboard = () => {
//   const [activeTab, setActiveTab] = useState("dashboard");
//   const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  
//   // Real Data States
//   const [products, setProducts] = useState([]);
//   const [stats, setStats] = useState(null);
//   const [loading, setLoading] = useState(true);

//   // Get Admin Info from LocalStorage (saved during login)
//   const userInfo = JSON.parse(localStorage.getItem("userInfo"));
//   const navigate = useNavigate();

//   useEffect(() => {
//     if (!userInfo || !userInfo.isAdmin) {
//       navigate("/login");
//       return;
//     }

//     const fetchAdminData = async () => {
//       try {
//         const config = { headers: { Authorization: `Bearer ${userInfo.token}` } };
        
//         const [prodRes, statsRes] = await Promise.all([
//           axios.get("http://localhost:5000/api/products"),
//           axios.get("http://localhost:5000/api/admin/stats", config) // You'll need to create this route
//         ]);

//         setProducts(prodRes.data);
//         setStats(statsRes.data);
//       } catch (error) {
//         console.error("Error fetching admin data", error);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchAdminData();
//   }, [navigate]);

//   const deleteHandler = async (id) => {
//     if (window.confirm("Are you sure you want to delete this product?")) {
//       try {
//         const config = { headers: { Authorization: `Bearer ${userInfo.token}` } };
//         await axios.delete(`http://localhost:5000/api/products/${id}`, config);
//         setProducts(products.filter((p) => p._id !== id));
//       } catch (error) {
//         alert("Error deleting product");
//       }
//     }
//   };

//   const logoutHandler = () => {
//     localStorage.removeItem("userInfo");
//     navigate("/login");
//   };

//   if (loading) return <div className="flex h-screen items-center justify-center">Loading Admin Panel...</div>;

//   return (
//     <div className="min-h-screen bg-background">
//       {/* Sidebar logic remains same as yours... */}
//       <aside className={cn("fixed top-0 left-0 h-full w-64 bg-card border-r border-border z-50 transform transition-transform duration-300 lg:translate-x-0", isSidebarOpen ? "translate-x-0" : "-translate-x-full")}>
//         <div className="flex flex-col h-full">
//           <div className="p-6 border-b border-border">
//             <h1 className="font-display text-lg font-semibold">Aurex<span className="text-olive">.gen</span></h1>
//             <p className="text-[10px] uppercase tracking-wider text-muted-foreground">Admin Panel</p>
//           </div>
//           <nav className="flex-1 p-4 space-y-1">
//             <button onClick={() => setActiveTab("dashboard")} className={cn("w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium", activeTab === "dashboard" ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-muted")}>
//               <LayoutDashboard className="h-5 w-5" /> Dashboard
//             </button>
//             <button onClick={() => setActiveTab("products")} className={cn("w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium", activeTab === "products" ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-muted")}>
//               <Package className="h-5 w-5" /> Products
//             </button>
//           </nav>
//           <div className="p-4 border-t">
//             <Button variant="ghost" className="w-full justify-start text-destructive" onClick={logoutHandler}>
//               <LogOut className="h-5 w-5 mr-3" /> Logout
//             </Button>
//           </div>
//         </div>
//       </aside>

//       <div className="lg:pl-64">
//         <header className="sticky top-0 bg-card/95 backdrop-blur-md border-b p-4 flex justify-between items-center">
//           <h2 className="font-display text-xl capitalize">{activeTab}</h2>
//           <div className="flex items-center gap-3">
//             <div className="text-right hidden sm:block">
//               <p className="text-sm font-medium">{userInfo.name}</p>
//               <p className="text-xs text-muted-foreground">{userInfo.email}</p>
//             </div>
//             <div className="w-10 h-10 rounded-full bg-olive text-white flex items-center justify-center">AD</div>
//           </div>
//         </header>

//         <main className="p-4 lg:p-8">
//           {activeTab === "dashboard" && (
//             <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
//               <StatCard label="Total Products" value={products.length} icon={Package} />
//               <StatCard label="Total Revenue" value={stats?.totalRevenue || "$0"} icon={DollarSign} />
//               {/* Add more StatCards as needed */}
//             </div>
//           )}

//           {activeTab === "products" && (
//             <div className="space-y-6">
//               <div className="flex justify-between items-center">
//                 <h3 className="text-2xl font-display">Inventory</h3>
//                 <Button className="bg-olive hover:bg-black"><Plus className="mr-2 h-4 w-4"/> Add Product</Button>
//               </div>
//               <div className="bg-card rounded-xl border overflow-hidden">
//                 <Table>
//                   <TableHeader>
//                     <TableRow>
//                       <TableHead>Product</TableHead>
//                       <TableHead>Category</TableHead>
//                       <TableHead>Price</TableHead>
//                       <TableHead>Actions</TableHead>
//                     </TableRow>
//                   </TableHeader>
//                   <TableBody>
//                     {products.map((p) => (
//                       <TableRow key={p._id}>
//                         <TableCell className="flex items-center gap-3">
//                           <img src={p.image} className="w-10 h-10 rounded object-cover" />
//                           {p.name}
//                         </TableCell>
//                         <TableCell>{p.category}</TableCell>
//                         <TableCell>${p.price}</TableCell>
//                         <TableCell>
//                           <Button variant="ghost" size="icon" onClick={() => deleteHandler(p._id)} className="text-destructive">
//                             <Trash2 className="h-4 w-4" />
//                           </Button>
//                         </TableCell>
//                       </TableRow>
//                     ))}
//                   </TableBody>
//                 </Table>
//               </div>
//             </div>
//           )}
//         </main>
//       </div>
//     </div>
//   );
// };

// // Small helper component for Stats
// const StatCard = ({ label, value, icon: Icon }) => (
//   <div className="p-6 bg-card rounded-xl border flex items-center gap-4">
//     <div className="w-12 h-12 bg-muted rounded-lg flex items-center justify-center text-olive"><Icon /></div>
//     <div>
//       <p className="text-2xl font-bold">{value}</p>
//       <p className="text-sm text-muted-foreground">{label}</p>
//     </div>
//   </div>
// );

// export default AdminDashboard;































// import { useState, useEffect } from "react";
// import { useNavigate } from "react-router-dom";
// import axios from "axios";
// import { 
//   LayoutDashboard, Package, LogOut, DollarSign, Plus, Trash2, ShoppingCart, Eye 
// } from "lucide-react";
// import { Button } from "@/components/ui/button";
// import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
// import { cn } from "@/lib/utils";

// const AdminDashboard = () => {
//   const [activeTab, setActiveTab] = useState("dashboard");
//   const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  
//   // Real Data States
//   const [products, setProducts] = useState([]);
//   const [stats, setStats] = useState(null);
//   const [loading, setLoading] = useState(true);

//   // Get Admin Info from LocalStorage
//   const userInfo = JSON.parse(localStorage.getItem("userInfo"));
//   const navigate = useNavigate();

//   useEffect(() => {
//     // 1. Security Check: Redirect if not admin
//     if (!userInfo || !userInfo.isAdmin) {
//       navigate("/login");
//       return;
//     }

//     // 2. Data Fetching Logic
//     const fetchAdminData = async () => {
//       try {
//         setLoading(true);
//         const config = { 
//           headers: { Authorization: `Bearer ${userInfo.token}` } 
//         };
        
//         // Fetch products and stats in parallel
//         const [prodRes, statsRes] = await Promise.all([
//           axios.get("http://localhost:5000/api/products"),
//           axios.get("http://localhost:5000/api/admin/stats", config)
//         ]);

//         setProducts(prodRes.data);
//         setStats(statsRes.data);
//       } catch (error) {
//         console.error("Error fetching admin data", error);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchAdminData();
//   }, [navigate, userInfo?.token]);

//   const deleteHandler = async (id) => {
//     if (window.confirm("Are you sure you want to delete this product?")) {
//       try {
//         const config = { 
//           headers: { Authorization: `Bearer ${userInfo.token}` } 
//         };
//         await axios.delete(`http://localhost:5000/api/products/${id}`, config);
//         // Remove from local state to update UI instantly
//         setProducts(products.filter((p) => p._id !== id));
//       } catch (error) {
//         alert("Error deleting product. Make sure the backend route exists.");
//       }
//     }
//   };

//   const logoutHandler = () => {
//     localStorage.removeItem("userInfo");
//     navigate("/login");
//   };

//   if (loading) {
//     return (
//       <div className="flex h-screen items-center justify-center bg-background font-display">
//         <div className="text-center">
//           <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-olive mb-4 mx-auto"></div>
//           <p className="text-muted-foreground">Loading Secure Admin Panel...</p>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-background text-foreground">
//       {/* Sidebar */}
//       <aside className={cn(
//         "fixed top-0 left-0 h-full w-64 bg-card border-r border-border z-50 transform transition-transform duration-300 lg:translate-x-0",
//         isSidebarOpen ? "translate-x-0" : "-translate-x-full"
//       )}>
//         <div className="flex flex-col h-full">
//           <div className="p-6 border-b border-border">
//             <h1 className="font-display text-xl font-semibold">Aurex<span className="text-olive">.gen</span></h1>
//             <p className="text-[10px] uppercase tracking-wider text-muted-foreground mt-1">Management Suite</p>
//           </div>
          
//           <nav className="flex-1 p-4 space-y-2">
//             <button 
//               onClick={() => setActiveTab("dashboard")} 
//               className={cn(
//                 "w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors", 
//                 activeTab === "dashboard" ? "bg-olive text-white" : "text-muted-foreground hover:bg-muted"
//               )}
//             >
//               <LayoutDashboard className="h-5 w-5" /> Dashboard
//             </button>
//             <button 
//               onClick={() => setActiveTab("products")} 
//               className={cn(
//                 "w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors", 
//                 activeTab === "products" ? "bg-olive text-white" : "text-muted-foreground hover:bg-muted"
//               )}
//             >
//               <Package className="h-5 w-5" /> Products
//             </button>
//           </nav>

//           <div className="p-4 border-t border-border">
//             <Button variant="ghost" className="w-full justify-start text-destructive hover:bg-destructive/10" onClick={logoutHandler}>
//               <LogOut className="h-5 w-5 mr-3" /> Logout
//             </Button>
//           </div>
//         </div>
//       </aside>

//       {/* Main Content Area */}
//       <div className="lg:pl-64">
//         {/* Header */}
//         <header className="sticky top-0 bg-card/95 backdrop-blur-md border-b border-border p-4 flex justify-between items-center z-40">
//           <h2 className="font-display text-xl capitalize font-medium">{activeTab}</h2>
//           <div className="flex items-center gap-4">
//             <div className="text-right hidden sm:block">
//               <p className="text-sm font-semibold">{userInfo?.name || "Admin User"}</p>
//               <p className="text-xs text-muted-foreground">{userInfo?.email}</p>
//             </div>
//             <div className="w-10 h-10 rounded-full bg-olive text-white flex items-center justify-center font-bold">
//               {userInfo?.name?.charAt(0) || "A"}
//             </div>
//           </div>
//         </header>

//         <main className="p-6 lg:p-10">
//           {activeTab === "dashboard" && (
//             <div className="space-y-8">
//               <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
//                 <StatCard label="Total Revenue" value={stats?.totalRevenue || "$0"} icon={DollarSign} color="text-emerald-600" />
//                 <StatCard label="Total Orders" value={stats?.totalOrders || "0"} icon={ShoppingCart} color="text-blue-600" />
//                 <StatCard label="Active Products" value={products.length} icon={Package} color="text-olive" />
//                 <StatCard label="Site Visitors" value="28,493" icon={Eye} color="text-amber-600" />
//               </div>
              
//               {/* Optional: Add a "Recent Activity" or "Inventory Overview" section here */}
//             </div>
//           )}

//           {activeTab === "products" && (
//             <div className="space-y-6">
//               <div className="flex justify-between items-center">
//                 <div>
//                   <h3 className="text-2xl font-display font-semibold">Inventory</h3>
//                   <p className="text-sm text-muted-foreground">Manage your luxury product catalog</p>
//                 </div>
//                 <Button className="bg-olive hover:bg-black text-white transition-colors">
//                   <Plus className="mr-2 h-4 w-4"/> Add Product
//                 </Button>
//               </div>

//               <div className="bg-card rounded-xl border border-border shadow-sm overflow-hidden">
//                 <Table>
//                   <TableHeader className="bg-muted/50">
//                     <TableRow>
//                       <TableHead className="w-[400px]">Product</TableHead>
//                       <TableHead>Category</TableHead>
//                       <TableHead>Price</TableHead>
//                       <TableHead className="text-right">Actions</TableHead>
//                     </TableRow>
//                   </TableHeader>
//                   <TableBody>
//                     {products.length === 0 ? (
//                       <TableRow>
//                         <TableCell colSpan={4} className="text-center py-20 text-muted-foreground">
//                           No products found in inventory.
//                         </TableCell>
//                       </TableRow>
//                     ) : (
//                       products.map((p) => (
//                         <TableRow key={p._id} className="hover:bg-muted/30 transition-colors">
//                           <TableCell className="font-medium">
//                             <div className="flex items-center gap-4">
//                               <img 
//                                 src={p.image} 
//                                 alt={p.name} 
//                                 className="w-12 h-12 rounded-lg object-cover border border-border" 
//                               />
//                               <span>{p.name}</span>
//                             </div>
//                           </TableCell>
//                           <TableCell className="capitalize">{p.category}</TableCell>
//                           <TableCell className="font-semibold">${p.price.toLocaleString()}</TableCell>
//                           <TableCell className="text-right">
//                             <div className="flex justify-end gap-2">
//                               <Button variant="outline" size="icon" className="h-8 w-8">
//                                 <Plus className="h-4 w-4" /> {/* Represents Edit/View */}
//                               </Button>
//                               <Button 
//                                 variant="ghost" 
//                                 size="icon" 
//                                 onClick={() => deleteHandler(p._id)} 
//                                 className="h-8 w-8 text-destructive hover:bg-destructive/10"
//                               >
//                                 <Trash2 className="h-4 w-4" />
//                               </Button>
//                             </div>
//                           </TableCell>
//                         </TableRow>
//                       ))
//                     )}
//                   </TableBody>
//                 </Table>
//               </div>
//             </div>
//           )}
//         </main>
//       </div>
//     </div>
//   );
// };

// // Reusable Stat Card Component
// const StatCard = ({ label, value, icon: Icon, color }) => (
//   <div className="p-6 bg-card rounded-xl border border-border flex items-center gap-5 shadow-sm hover:shadow-md transition-shadow">
//     <div className={cn("w-14 h-14 rounded-2xl bg-muted flex items-center justify-center", color)}>
//       <Icon className="h-7 w-7" />
//     </div>
//     <div>
//       <p className="text-2xl font-bold tracking-tight">{value}</p>
//       <p className="text-xs uppercase tracking-wider text-muted-foreground font-medium">{label}</p>
//     </div>
//   </div>
// );

// export default AdminDashboard;





















// import { useState, useEffect } from "react";
// import { useNavigate } from "react-router-dom";
// import axios from "axios";
// import { 
//   LayoutDashboard, Package, LogOut, DollarSign, Plus, Trash2, ShoppingCart, Eye, X 
// } from "lucide-react";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Label } from "@/components/ui/label";
// import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
// import { cn } from "@/lib/utils";
// import { toast } from "sonner";

// const AdminDashboard = () => {
//   const [activeTab, setActiveTab] = useState("dashboard");
//   const [isModalOpen, setIsModalOpen] = useState(false);
  
//   // Form State
//   const [formData, setFormData] = useState({
//     name: "", price: "", description: "", image: "", category: "ring", stock: 0
//   });

//   const [products, setProducts] = useState([]);
//   const [stats, setStats] = useState(null);
//   const [loading, setLoading] = useState(true);

//   const userInfo = JSON.parse(localStorage.getItem("userInfo"));
//   const navigate = useNavigate();

//   useEffect(() => {
//     if (!userInfo || !userInfo.isAdmin) {
//       navigate("/login");
//       return;
//     }

//     const fetchAdminData = async () => {
//       try {
//         const config = { headers: { Authorization: `Bearer ${userInfo.token}` } };
//         const [prodRes, statsRes] = await Promise.all([
//           axios.get("http://localhost:5000/api/products"),
//           axios.get("http://localhost:5000/api/admin/stats", config)
//         ]);
//         setProducts(prodRes.data);
//         setStats(statsRes.data);
//       } catch (error) {
//         console.error("Error fetching admin data", error);
//       } finally {
//         setLoading(false);
//       }
//     };
//     fetchAdminData();
//   }, [navigate, userInfo?.token]);

//   // Handle Form Submission
//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       const config = { headers: { Authorization: `Bearer ${userInfo.token}` } };
//       const { data } = await axios.post("http://localhost:5000/api/admin/products", formData, config);
      
//       setProducts([...products, data]); // Add new product to UI
//       setIsModalOpen(false); // Close Modal
//       setFormData({ name: "", price: "", description: "", image: "", category: "ring", stock: 0 }); // Reset
//       toast.success("Product added successfully!");
//     } catch (error) {
//       toast.error("Failed to add product");
//     }
//   };

//   const deleteHandler = async (id) => {
//     if (window.confirm("Are you sure?")) {
//       try {
//         const config = { headers: { Authorization: `Bearer ${userInfo.token}` } };
//         await axios.delete(`http://localhost:5000/api/admin/products/${id}`, config);
//         setProducts(products.filter((p) => p._id !== id));
//         toast.success("Product deleted");
//       } catch (error) {
//         toast.error("Delete failed");
//       }
//     }
//   };

//   if (loading) return <div className="h-screen flex items-center justify-center">Loading...</div>;

//   return (
//     <div className="min-h-screen bg-background text-foreground">
//       {/* Sidebar (same as before) */}
//       <aside className="fixed top-0 left-0 h-full w-64 bg-card border-r border-border z-40 hidden lg:block">
//         <div className="p-6 border-b">
//           <h1 className="font-display text-xl font-semibold">Aurex<span className="text-olive">.gen</span></h1>
//         </div>
//         <nav className="p-4 space-y-2">
//           <button onClick={() => setActiveTab("dashboard")} className={cn("w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm", activeTab === "dashboard" ? "bg-olive text-white" : "hover:bg-muted")}>
//             <LayoutDashboard className="h-5 w-5" /> Dashboard
//           </button>
//           <button onClick={() => setActiveTab("products")} className={cn("w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm", activeTab === "products" ? "bg-olive text-white" : "hover:bg-muted")}>
//             <Package className="h-5 w-5" /> Products
//           </button>
//         </nav>
//       </aside>

//       <div className="lg:pl-64">
//         <header className="p-4 border-b flex justify-between items-center bg-card">
//           <h2 className="text-xl font-display capitalize">{activeTab}</h2>
//           <Button variant="ghost" onClick={() => { localStorage.removeItem("userInfo"); navigate("/login"); }}>
//             <LogOut className="h-5 w-5 mr-2" /> Logout
//           </Button>
//         </header>

//         <main className="p-6">
//           {activeTab === "dashboard" && (
//              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//                 <StatCard label="Total Revenue" value={stats?.totalRevenue || "$0"} icon={DollarSign} />
//                 <StatCard label="Orders" value={stats?.totalOrders || "0"} icon={ShoppingCart} />
//                 <StatCard label="Products" value={products.length} icon={Package} />
//              </div>
//           )}

//           {activeTab === "products" && (
//             <div className="space-y-6">
//               <div className="flex justify-between items-center">
//                 <h3 className="text-2xl font-display font-semibold">Product Catalog</h3>
//                 <Button onClick={() => setIsModalOpen(true)} className="bg-olive hover:bg-black text-white">
//                   <Plus className="mr-2 h-4 w-4"/> Add New Jewelry
//                 </Button>
//               </div>

//               <div className="bg-card rounded-xl border border-border overflow-hidden">
//                 <Table>
//                   <TableHeader>
//                     <TableRow>
//                       <TableHead>Product</TableHead>
//                       <TableHead>Category</TableHead>
//                       <TableHead>Price</TableHead>
//                       <TableHead className="text-right">Actions</TableHead>
//                     </TableRow>
//                   </TableHeader>
//                   <TableBody>
//                     {products.map((p) => (
//                       <TableRow key={p._id}>
//                         <TableCell className="flex items-center gap-4">
//                           <img src={p.image} className="w-10 h-10 rounded-md object-cover" />
//                           <span className="font-medium">{p.name}</span>
//                         </TableCell>
//                         <TableCell className="capitalize">{p.category}</TableCell>
//                         <TableCell>${p.price}</TableCell>
//                         <TableCell className="text-right">
//                           <Button variant="ghost" size="icon" onClick={() => deleteHandler(p._id)} className="text-destructive">
//                             <Trash2 className="h-4 w-4" />
//                           </Button>
//                         </TableCell>
//                       </TableRow>
//                     ))}
//                   </TableBody>
//                 </Table>
//               </div>
//             </div>
//           )}
//         </main>
//       </div>

//       {/* --- ADD PRODUCT MODAL --- */}
//       {isModalOpen && (
//         <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
//           <div className="bg-card border border-border w-full max-w-lg rounded-2xl shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200">
//             <div className="p-6 border-b flex justify-between items-center bg-muted/30">
//               <h3 className="text-xl font-display font-semibold">Add New Piece</h3>
//               <button onClick={() => setIsModalOpen(false)} className="text-muted-foreground hover:text-foreground">
//                 <X className="h-6 w-6" />
//               </button>
//             </div>
            
//             <form onSubmit={handleSubmit} className="p-6 space-y-4">
//               <div className="grid grid-cols-2 gap-4">
//                 <div className="space-y-2 col-span-2">
//                   <Label>Product Name</Label>
//                   <Input required value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} placeholder="e.g. Diamond Halo Ring" />
//                 </div>
//                 <div className="space-y-2">
//                   <Label>Price ($)</Label>
//                   <Input required type="number" value={formData.price} onChange={(e) => setFormData({...formData, price: e.target.value})} placeholder="2999" />
//                 </div>
//                 <div className="space-y-2">
//                   <Label>Stock</Label>
//                   <Input required type="number" value={formData.stock} onChange={(e) => setFormData({...formData, stock: e.target.value})} placeholder="10" />
//                 </div>
//                 <div className="space-y-2 col-span-2">
//                   <Label>Image URL</Label>
//                   <Input required value={formData.image} onChange={(e) => setFormData({...formData, image: e.target.value})} placeholder="https://unsplash.com/..." />
//                 </div>
//                 <div className="space-y-2 col-span-2">
//                   <Label>Category</Label>
//                   <select 
//                     className="w-full h-10 px-3 rounded-md border border-input bg-background text-sm"
//                     value={formData.category} 
//                     onChange={(e) => setFormData({...formData, category: e.target.value})}
//                   >
//                     <option value="ring">Ring</option>
//                     <option value="pendant">Pendant</option>
//                     <option value="bracelet">Bracelet</option>
//                     <option value="earring">Earring</option>
//                   </select>
//                 </div>
//                 <div className="space-y-2 col-span-2">
//                   <Label>Description</Label>
//                   <textarea 
//                     className="w-full min-h-[100px] p-3 rounded-md border border-input bg-background text-sm"
//                     value={formData.description}
//                     onChange={(e) => setFormData({...formData, description: e.target.value})}
//                     placeholder="Describe the gemstone, cut, and material..."
//                   />
//                 </div>
//               </div>

//               <div className="pt-4 flex gap-3">
//                 <Button type="button" variant="outline" className="flex-1" onClick={() => setIsModalOpen(false)}>Cancel</Button>
//                 <Button type="submit" className="flex-1 bg-olive hover:bg-black text-white">Save Product</Button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// const StatCard = ({ label, value, icon: Icon }) => (
//   <div className="p-6 bg-card rounded-xl border flex items-center gap-4 shadow-sm">
//     <div className="w-12 h-12 bg-olive/10 rounded-full flex items-center justify-center text-olive"><Icon className="h-6 w-6" /></div>
//     <div>
//       <p className="text-2xl font-bold tracking-tight">{value}</p>
//       <p className="text-xs uppercase text-muted-foreground font-medium tracking-wider">{label}</p>
//     </div>
//   </div>
// );

// export default AdminDashboard;















import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { 
  LayoutDashboard, Package, LogOut, DollarSign, Plus, Trash2, ShoppingCart, X, Loader2
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [uploading, setUploading] = useState(false);
  
  // Form State - Note: image is now null initially for file handling
  const [formData, setFormData] = useState({
    name: "", 
    price: "", 
    description: "", 
    image: null, 
    category: "ring", 
    stock: 0
  });

  const [products, setProducts] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  const userInfo = JSON.parse(localStorage.getItem("userInfo"));
  const navigate = useNavigate();

  useEffect(() => {
    if (!userInfo || !userInfo.isAdmin) {
      navigate("/login");
      return;
    }

    const fetchAdminData = async () => {
      try {
        const config = { headers: { Authorization: `Bearer ${userInfo.token}` } };
        const [prodRes, statsRes] = await Promise.all([
          axios.get("http://localhost:5000/api/products"),
          axios.get("http://localhost:5000/api/admin/stats", config)
        ]);
        setProducts(prodRes.data);
        setStats(statsRes.data);
      } catch (error) {
        console.error("Error fetching admin data", error);
        toast.error("Failed to load dashboard data");
      } finally {
        setLoading(false);
      }
    };
    fetchAdminData();
  }, [navigate, userInfo?.token]);

  // Handle Form Submission with Multipart/Form-Data
  const handleSubmit = async (e) => {
    e.preventDefault();
    setUploading(true);

    const formPayload = new FormData();
    formPayload.append("name", formData.name);
    formPayload.append("price", formData.price);
    formPayload.append("description", formData.description);
    formPayload.append("category", formData.category);
    formPayload.append("stock", formData.stock);
    formPayload.append("image", formData.image); 

    try {
      const config = { 
        headers: { 
          Authorization: `Bearer ${userInfo.token}`,
          "Content-Type": "multipart/form-data" 
        } 
      };
      
      const { data } = await axios.post("http://localhost:5000/api/admin/products", formPayload, config);
      // const { data } = await axios.post("http://localhost:5000/api/products", formPayload, config);
      
      setProducts([...products, data]); 
      setIsModalOpen(false); 
      setFormData({ name: "", price: "", description: "", image: null, category: "ring", stock: 0 }); 
      toast.success("Product with image uploaded successfully!");
    } catch (error) {
      console.error(error);
      toast.error(error.response?.data?.message || "Upload failed");
    } finally {
      setUploading(false);
    }
  };

  const deleteHandler = async (id) => {
    if (window.confirm("Are you sure you want to delete this piece?")) {
      try {
        const config = { headers: { Authorization: `Bearer ${userInfo.token}` } };
        await axios.delete(`http://localhost:5000/api/admin/products/${id}`, config);
        setProducts(products.filter((p) => p._id !== id));
        toast.success("Product deleted");
      } catch (error) {
        toast.error("Delete failed");
      }
    }
  };

  if (loading) return (
    <div className="h-screen flex flex-col items-center justify-center space-y-4">
      <Loader2 className="h-8 w-8 animate-spin text-olive" />
      <p className="text-muted-foreground font-display">Securing Admin Access...</p>
    </div>
  );

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Sidebar */}
      <aside className="fixed top-0 left-0 h-full w-64 bg-card border-r border-border z-40 hidden lg:block">
        <div className="p-6 border-b">
          <h1 className="font-display text-xl font-semibold">Aurex<span className="text-olive">.gen</span></h1>
        </div>
        <nav className="p-4 space-y-2">
          <button onClick={() => setActiveTab("dashboard")} className={cn("w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm transition-all", activeTab === "dashboard" ? "bg-olive text-white shadow-md" : "hover:bg-muted text-muted-foreground")}>
            <LayoutDashboard className="h-5 w-5" /> Dashboard
          </button>
          <button onClick={() => setActiveTab("products")} className={cn("w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm transition-all", activeTab === "products" ? "bg-olive text-white shadow-md" : "hover:bg-muted text-muted-foreground")}>
            <Package className="h-5 w-5" /> Products
          </button>
        </nav>
      </aside>

      <div className="lg:pl-64">
        <header className="p-4 border-b flex justify-between items-center bg-card sticky top-0 z-30">
          <h2 className="text-xl font-display capitalize font-semibold">{activeTab}</h2>
          <div className="flex items-center gap-4">
            <div className="text-right hidden sm:block">
                <p className="text-sm font-medium">{userInfo?.name}</p>
                <p className="text-xs text-muted-foreground">Administrator</p>
            </div>
            <Button variant="ghost" size="icon" onClick={() => { localStorage.removeItem("userInfo"); navigate("/login"); }} className="text-destructive">
                <LogOut className="h-5 w-5" />
            </Button>
          </div>
        </header>

        <main className="p-6 max-w-7xl mx-auto">
          {activeTab === "dashboard" && (
             <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <StatCard label="Total Revenue" value={stats?.totalRevenue || "$0"} icon={DollarSign} />
                <StatCard label="Orders" value={stats?.totalOrders || "0"} icon={ShoppingCart} />
                <StatCard label="Live Products" value={products.length} icon={Package} />
             </div>
          )}

          {activeTab === "products" && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <h3 className="text-2xl font-display font-semibold text-olive">Product Catalog</h3>
                <Button onClick={() => setIsModalOpen(true)} className="bg-olive hover:bg-black text-white transition-all">
                  <Plus className="mr-2 h-4 w-4"/> Add New Jewelry
                </Button>
              </div>

              <div className="bg-card rounded-xl border border-border overflow-hidden shadow-sm">
                <Table>
                  <TableHeader className="bg-muted/50">
                    <TableRow>
                      <TableHead>Product</TableHead>
                      <TableHead>Category</TableHead>
                      <TableHead>Price</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {products.map((p) => (
                      <TableRow key={p._id} className="hover:bg-muted/20">
                        <TableCell className="flex items-center gap-4">
                          <img src={p.image} className="w-12 h-12 rounded-lg object-cover border" alt={p.name} />
                          <span className="font-medium">{p.name}</span>
                        </TableCell>
                        <TableCell className="capitalize text-muted-foreground">{p.category}</TableCell>
                        <TableCell className="font-semibold">${p.price.toLocaleString()}</TableCell>
                        <TableCell className="text-right">
                          <Button variant="ghost" size="icon" onClick={() => deleteHandler(p._id)} className="text-destructive hover:bg-destructive/10">
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </div>
          )}
        </main>
      </div>

      {/* --- ADD PRODUCT MODAL --- */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="bg-card border border-border w-full max-w-lg rounded-2xl shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200">
            <div className="p-6 border-b flex justify-between items-center bg-muted/30">
              <h3 className="text-xl font-display font-semibold">Add New Luxury Piece</h3>
              <button onClick={() => setIsModalOpen(false)} className="text-muted-foreground hover:text-foreground">
                <X className="h-6 w-6" />
              </button>
            </div>
            
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2 col-span-2">
                  <Label>Product Name</Label>
                  <Input required value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} placeholder="e.g. Celestial Diamond Pendant" />
                </div>
                
                <div className="space-y-2">
                  <Label>Price ($)</Label>
                  <Input required type="number" value={formData.price} onChange={(e) => setFormData({...formData, price: e.target.value})} placeholder="2999" />
                </div>
                
                <div className="space-y-2">
                  <Label>Stock Count</Label>
                  <Input required type="number" value={formData.stock} onChange={(e) => setFormData({...formData, stock: e.target.value})} placeholder="10" />
                </div>

                {/* FILE UPLOAD INPUT */}
                <div className="space-y-2 col-span-2">
                  <Label>Product Image</Label>
                  <Input 
                    type="file" 
                    accept="image/*"
                    required
                    onChange={(e) => setFormData({...formData, image: e.target.files[0]})} 
                    className="cursor-pointer file:text-olive file:font-semibold"
                  />
                  <p className="text-[10px] text-muted-foreground italic">Recommended: Square high-res JPG or PNG</p>
                </div>

                <div className="space-y-2 col-span-2">
                  <Label>Category</Label>
                  <select 
                    className="w-full h-10 px-3 rounded-md border border-input bg-background text-sm focus:ring-2 focus:ring-olive outline-none"
                    value={formData.category} 
                    onChange={(e) => setFormData({...formData, category: e.target.value})}
                  >
                    <option value="ring">Ring</option>
                    <option value="pendant">Pendant</option>
                    <option value="bracelet">Bracelet</option>
                    <option value="earring">Earring</option>
                    <option value="anklet">Anklet</option>
                  </select>
                </div>

                <div className="space-y-2 col-span-2">
                  <Label>Description</Label>
                  <textarea 
                    className="w-full min-h-[80px] p-3 rounded-md border border-input bg-background text-sm focus:ring-2 focus:ring-olive outline-none"
                    value={formData.description}
                    required
                    onChange={(e) => setFormData({...formData, description: e.target.value})}
                    placeholder="Describe the gemstone, metal, and craftsmanship..."
                  />
                </div>
              </div>

              <div className="pt-4 flex gap-3">
                <Button type="button" variant="outline" className="flex-1" onClick={() => setIsModalOpen(false)}>
                    Cancel
                </Button>
                <Button 
                    type="submit" 
                    disabled={uploading}
                    className="flex-1 bg-olive hover:bg-black text-white"
                >
                    {uploading ? (
                        <>
                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                            Uploading...
                        </>
                    ) : "Save Product"}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

const StatCard = ({ label, value, icon: Icon }) => (
  <div className="p-6 bg-card rounded-xl border border-border flex items-center gap-4 shadow-sm hover:shadow-md transition-shadow">
    <div className="w-12 h-12 bg-olive/10 rounded-full flex items-center justify-center text-olive">
        <Icon className="h-6 w-6" />
    </div>
    <div>
      <p className="text-2xl font-bold tracking-tight">{value}</p>
      <p className="text-xs uppercase text-muted-foreground font-medium tracking-wider">{label}</p>
    </div>
  </div>
);

export default AdminDashboard;