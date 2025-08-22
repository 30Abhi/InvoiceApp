import React from 'react';
import Button from '@mui/material/Button';
export default function ForbiddenPage() {
  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <h1>🚫 Access Denied</h1>
      <p>You do not have the necessary role to access this application.</p>
      <p>Please contact your administrator if you believe this is an error.</p>
      <Button 
        variant="contained" 
        onClick={() => alert('MUI button clicked!')}
      >
        Click Me
      </Button>
    </div>
  );
}