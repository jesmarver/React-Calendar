import { Navigate } from "react-router";

export const AuthenticatedRoute = ({ children }) => {

    const authStatus = 'authenticated';

    if (authStatus === 'checking') return null;
    if (authStatus === 'not-authenticated') return <Navigate to="/auth/login" />

    return children;
}