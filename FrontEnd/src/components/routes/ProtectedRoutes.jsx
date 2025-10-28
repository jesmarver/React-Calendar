import { Navigate } from "react-router";
import { useAuthStore } from "../../hooks";
import { useEffect } from "react";

export const AuthenticatedRoute = ({ children }) => {
    const { checkAuthToken, status } = useAuthStore();

    useEffect(() => {
        checkAuthToken();
    }, []);

    if (status === 'checking') return null;
    if (status === 'not-authenticated') return <Navigate to="/auth/login" />

    return children;
}

export const NotAuthenticatedRoute = ({ children }) => {

    const { checkAuthToken, status } = useAuthStore();

    useEffect(() => {
        checkAuthToken();
    }, []);

    if (status === 'checking') return null;
    if (status === 'authenticated') return <Navigate to='/' />

    return children;
}