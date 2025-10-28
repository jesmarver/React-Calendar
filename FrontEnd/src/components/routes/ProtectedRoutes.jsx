import { Navigate } from "react-router";
import { getEnvVariables } from "../../helpers";

export const AuthenticatedRoute = ({ children }) => {

    const authStatus = 'not-authenticated';

    if (authStatus === 'checking') return null;
    if (authStatus === 'not-authenticated') return <Navigate to="/auth/login" />

    return children;
}