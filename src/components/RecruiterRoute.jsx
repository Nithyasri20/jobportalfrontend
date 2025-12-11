// client/src/components/RecruiterRoute.jsx
import { Navigate, Outlet } from 'react-router-dom';
import { useSelector } from 'react-redux';

const RecruiterRoute = () => {
  const { user } = useSelector((state) => state.auth);

  if (!user) {
    return <Navigate to="/login" />;
  }

  if (user.role !== 'recruiter') {
    return <Navigate to="/dashboard" />;
  }

  return <Outlet />;
};

export default RecruiterRoute;