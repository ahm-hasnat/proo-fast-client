import React, { use } from 'react';
import { AuthContext } from '../Provider/AuthProvider';

const useAuth = () => {
    const authData = use(AuthContext);
    return authData;
};

export default useAuth;