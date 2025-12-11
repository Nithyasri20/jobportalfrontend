// // client/src/App.jsx
// import { useState, useEffect } from 'react';
// import { 
//   BrowserRouter as Router, 
//   Routes, 
//   Route, 
//   Navigate, 
//   useNavigate, 
//   useLocation,
//   Link
// } from 'react-router-dom';
// import { Toaster } from 'react-hot-toast';
// import { AuthProvider, useAuth } from './context/AuthContext';
// import Layout from './components/layout/Layout';
// import Home from './pages/Home';
// import About from './pages/About';
// import Contact from './pages/Contact';
// import Jobs from './pages/Jobs';
// import Login from './pages/auth/Login';
// import Register from './pages/auth/Register';
// import JobSeekerDashboard from './pages/jobseeker/Dashboard';
// import JobsList from './pages/jobseeker/JobsList';
// import JobDetail from './pages/jobseeker/JobDetail';
// import ApplyForJob from './pages/jobseeker/ApplyForJob';
// import RecruiterDashboard from './pages/recruiter/Dashboard';
// import { Suspense } from 'react';

// function App() {
//   return (
//     <>
//       <Toaster position="top-right" />
//       <AppContent />
//     </>
//   );
// }

// function AppContent() {
//   const { user, loading } = useAuth();
//   const navigate = useNavigate();
//   const location = useLocation();

//   // Ensure we're not on a protected route when not authenticated
//   useEffect(() => {
//     if (!loading) {
//       const protectedRoutes = ['/jobseeker', '/recruiter', '/dashboard'];
//       const isProtectedRoute = protectedRoutes.some(route => 
//         location.pathname.startsWith(route)
//       );
      
//       if (isProtectedRoute && !user) {
//         // Redirect to home if trying to access protected routes without authentication
//         navigate('/', { replace: true });
//       } else if (user && ['/login', '/register', '/'].includes(location.pathname)) {
//         // If user is logged in and tries to access auth pages or home, redirect to their dashboard
//         const dashboardPath = user.role === 'jobseeker' ? '/jobseeker/dashboard' : '/recruiter/dashboard';
//         navigate(dashboardPath, { replace: true });
//       }
//     }
//   }, [user, loading, location.pathname, navigate]);

//   const ProtectedRoute = ({ children, allowedRoles }) => {
//     if (loading) {
//       return (
//         <div className="min-h-screen flex items-center justify-center">
//           <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
//         </div>
//       );
//     }
    
//     if (!user) {
//       // Redirect to home if not authenticated (changed from login to home)
//       return <Navigate to="/" replace />;
//     }
    
//     if (!allowedRoles.includes(user.role)) {
//       // If user is authenticated but not authorized, redirect to their dashboard
//       const dashboardPath = user.role === 'jobseeker' ? '/jobseeker/dashboard' : '/recruiter/dashboard';
//       return <Navigate to={dashboardPath} replace />;
//     }
    
//     return children;
//   };

//   return (
//     <Suspense fallback={
//       <div className="min-h-screen flex items-center justify-center">
//         <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
//       </div>
//     }>
//       <Routes>
//         <Route path="/" element={<Layout />}>
//           <Route index element={<Home />} />
//           <Route path="about" element={<About />} />
//           <Route path="contact" element={<Contact />} />
//           <Route path="jobs" element={<JobsList />} />
//           <Route path="jobs/:id" element={<JobDetail />} />
//           <Route path="jobs/:id/apply" element={<ApplyForJob />} />
//           <Route path="login" element={<Login />} />
//           <Route path="register" element={<Register />} />
          
//           <Route 
//             path="jobseeker/*" 
//             element={
//               <ProtectedRoute allowedRoles={['jobseeker']}>
//                 <JobSeekerDashboard />
//               </ProtectedRoute>
//             } 
//           />
//           <Route 
//             path="recruiter/*" 
//             element={
//               <ProtectedRoute allowedRoles={['recruiter']}>
//                 <RecruiterDashboard />
//               </ProtectedRoute>
//             } 
//           />

//           {/* 404 Not Found Route */}
//           <Route 
//             path="*" 
//             element={
//               <div className="min-h-screen flex flex-col items-center justify-center p-4">
//                 <h1 className="text-4xl font-bold text-gray-900 mb-4">404</h1>
//                 <p className="text-lg text-gray-600 mb-8">Page not found</p>
//                 <Link 
//                   to="/" 
//                   className="px-4 py-2 bg-primary text-white rounded-md hover:bg-secondary transition-colors"
//                 >
//                   Go back home
//                 </Link>
//               </div>
//             } 
//           />
//         </Route>
//       </Routes>
//     </Suspense>
//   );
// }

// export default App;



// client/src/App.jsx
import { useState, useEffect } from 'react';
import { 
  BrowserRouter as Router, 
  Routes, 
  Route, 
  Navigate, 
  useNavigate, 
  useLocation,
  Link
} from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider, useAuth } from './context/AuthContext';
import Layout from './components/layout/Layout';
import Home from './pages/Home';
import About from './pages/About';
import Contact from './pages/Contact';
import Jobs from './pages/Jobs';
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
import JobSeekerDashboard from './pages/jobseeker/Dashboard';
import JobsList from './pages/jobseeker/JobsList';
import JobDetail from './pages/jobseeker/JobDetail';
import 'react-toastify/dist/ReactToastify.css';
import ApplyForJob from './pages/jobseeker/ApplyForJob';
import { Suspense } from 'react';

// Import Recruiter Components
import RecruiterDashboard from './pages/recruiter/RecruiterDashboard';
import PostJob from './pages/recruiter/PostJob';
import JobList from './pages/recruiter/JobList';
import ApplicationList from './pages/recruiter/ApplicationList';
import Applications from './pages/recruiter/Applications';

function App() {
  return (
    <AuthProvider>
      <Toaster position="top-right" />
      <Router>
        <AppContent />
      </Router>
    </AuthProvider>
  );
}

function AppContent() {
  const { user, loading } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  // Ensure we're not on a protected route when not authenticated
  useEffect(() => {
    if (!loading) {
      const protectedRoutes = ['/jobseeker', '/recruiter', '/dashboard'];
      const isProtectedRoute = protectedRoutes.some(route => 
        location.pathname.startsWith(route)
      );
      
      if (isProtectedRoute && !user) {
        // Redirect to home if trying to access protected routes without authentication
        navigate('/', { replace: true });
      } else if (user && ['/login', '/register', '/'].includes(location.pathname)) {
        // If user is logged in and tries to access auth pages or home, redirect to their dashboard
        const dashboardPath = user.role === 'jobseeker' ? '/jobseeker' : '/recruiter';
        navigate(dashboardPath, { replace: true });
      }
    }
  }, [user, loading, location.pathname, navigate]);

  const ProtectedRoute = ({ children, allowedRoles }) => {
    if (loading) {
      return (
        <div className="min-h-screen flex items-center justify-center">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
        </div>
      );
    }
    
    if (!user) {
      return <Navigate to="/" replace />;
    }
    
    if (!allowedRoles.includes(user.role)) {
      // If user is authenticated but not authorized, redirect to their dashboard
      const dashboardPath = user.role === 'jobseeker' ? '/jobseeker' : '/recruiter';
      return <Navigate to={dashboardPath} replace />;
    }
    
    return children;
  };

  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
      </div>
    }>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="contact" element={<Contact />} />
          <Route path="jobs" element={<JobsList />} />
          <Route path="jobs/:id" element={<JobDetail />} />
          <Route path="jobs/:id/apply" element={<ApplyForJob />} />
          <Route path="login" element={<Login />} />
          <Route path="register" element={<Register />} />
          
          {/* Jobseeker Routes */}
          <Route 
            path="jobseeker/*" 
            element={
              <ProtectedRoute allowedRoles={['jobseeker']}>
                <JobSeekerDashboard />
              </ProtectedRoute>
            } 
          />

          {/* Recruiter Routes */}
          <Route path="recruiter">
            <Route 
              index 
              element={
                <ProtectedRoute allowedRoles={['recruiter']}>
                  <RecruiterDashboard>
                    <JobList />
                  </RecruiterDashboard>
                </ProtectedRoute>
              } 
            />
            <Route 
              path="post-job" 
              element={
                <ProtectedRoute allowedRoles={['recruiter']}>
                  <RecruiterDashboard>
                    <PostJob />
                  </RecruiterDashboard>
                </ProtectedRoute>
              } 
            />
            <Route 
              path="jobs" 
              element={
                <ProtectedRoute allowedRoles={['recruiter']}>
                  <RecruiterDashboard>
                    <JobList />
                  </RecruiterDashboard>
                </ProtectedRoute>
              } 
            />
            <Route 
              path="jobs/:jobId/applications" 
              element={
                <ProtectedRoute allowedRoles={['recruiter']}>
                  <RecruiterDashboard>
                    <ApplicationList />
                  </RecruiterDashboard>
                </ProtectedRoute>
              } 
            />
            <Route 
              path="jobs/:jobId/edit" 
              element={
                <ProtectedRoute allowedRoles={['recruiter']}>
                  <RecruiterDashboard>
                    <PostJob />
                  </RecruiterDashboard>
                </ProtectedRoute>
              } 
            />
            <Route 
              path="applications" 
              element={
                <ProtectedRoute allowedRoles={['recruiter']}>
                  <RecruiterDashboard>
                    <Applications />
                  </RecruiterDashboard>
                </ProtectedRoute>
              } 
            />
          </Route>

          {/* 404 Not Found Route */}
          <Route 
            path="*" 
            element={
              <div className="min-h-screen flex flex-col items-center justify-center p-4">
                <h1 className="text-4xl font-bold text-gray-900 mb-4">404</h1>
                <p className="text-lg text-gray-600 mb-8">Page not found</p>
                <Link 
                  to="/" 
                  className="px-4 py-2 bg-primary text-white rounded-md hover:bg-secondary transition-colors"
                >
                  Go back home
                </Link>
              </div>
            } 
          />
        </Route>
      </Routes>
    </Suspense>
  );
}

export default App;