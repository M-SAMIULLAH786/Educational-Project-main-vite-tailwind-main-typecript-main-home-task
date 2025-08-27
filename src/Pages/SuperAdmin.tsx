import React from 'react';

const SuperAdmin: React.FC = () => {
    return (
        <div>
            <h1 className="text-3xl font-bold mb-4">Super Admin Dashboard</h1>
            <p>Protected content only visible when authenticated.</p>
        </div>
    );
};

export default SuperAdmin;