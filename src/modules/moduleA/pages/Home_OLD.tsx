import React, { useEffect, useState } from 'react';
// import { Box, Typography, Button } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { showMessage, showNotification } from '../../../shared/utils/toast';
import AuthService from '../../../core/auth/authService';
import CommonTable from '../../../shared/components/CommonTable';

const Home: React.FC = () => {
  const navigate = useNavigate();
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const handleLogin = (): void => {
    AuthService.redirectToLogin();
  };

  // const handleNavigate = (): void => {
  //   navigate('/dashboard');
  // };

  const handleLogout = (): void => {
    AuthService.logout();
    navigate('/');
  };

              

interface User {
  id: string;
  name: string;
  email: string;
  role: string;
}

const columns = [
  { title: 'Name', dataIndex: 'name', key: 'name', sorter: (a:string, b:string) => a.name.localeCompare(b.name) },
  { title: 'Email', dataIndex: 'email', key: 'email' },
  { title: 'Role', dataIndex: 'role', key: 'role', 
    filters: [
      { text: 'Admin', value: 'Admin' },
      { text: 'User', value: 'User' },
      {text: 'Clark', value: 'Clark'}
    ],
    onFilter: (value: any, record: { role: any; }) => record.role === value, },
];

useEffect(()=>{
  const usersData: User[] = [
  { id: '1', name: 'John Doe', email: 'john@example.com', role: 'Admin' },
  { id: '2', name: 'Jane Smith', email: 'jane@example.com', role: 'User' },
  { id: '3', name: 'Ani Smith', email: 'jane@example.com', role: 'User' },
  { id: '4', name: 'Bob Smith', email: 'jane@example.com', role: 'Admin' },
  { id: '5', name: 'Jane Smith', email: 'jane@example.com', role: 'User' },
  { id: '6', name: 'Jane Smith', email: 'jane@example.com', role: 'Clark' },

];

  setTimeout(() => {
    setUsers(usersData);
    setLoading(false)
  }, 2000);
},[])

const handleRowClick = (record:any)=>{
   showMessage('success', 'User created successfully!');
    showNotification('error', 'Login failed', 'Invalid credentials. Please try again.');
  console.log('Clicked on Row ', record);
}

  return (
    <div>
      {!AuthService.isAuthenticated() && (
        <div>
          Click to
          <button onClick={handleLogin}>Login with PingID</button>
        </div>
      )}

      {AuthService.isAuthenticated() && (
        <>
          <p>
            Welcome to the App
          </p>
          <p  style={{ maxWidth: 600, marginBottom: 4 }}>
            This is a generic frontend architecture built with React, TypeScript, Redux Toolkit,
            Axios, Material UI, and role-based access control. Use this as a foundation for any
            domain.
          </p>
          {/* <Button variant="contained" color="primary" onClick={handleNavigate}>
            Go to Dashboard
          </Button> */}
          <button  onClick={handleLogout}>
            Log Out
          </button>
            <CommonTable 
              columns={columns} 
              data={users} 
              loading={loading} 

              onRowClick={(record) => handleRowClick(record)}
              pagination={true}

              enableRowSelection={true}
              rowSelection={{
                type: 'checkbox',
                onChange: (selectedRowKeys, selectedRows) => {
                  console.log('Selected:', selectedRows);
                },
                getCheckboxProps: (record) => ({
                  disabled: record.role === 'Admin', // Disable selection for admins
                }),
              }}
            />
        
        </>
      )}
    </div>
  );
};

export default Home;
