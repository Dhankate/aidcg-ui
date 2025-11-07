import React from 'react';
import { ConfigProvider } from 'antd';
import 'antd/dist/reset.css'; 
import AppRoutes from '@core/routes/AppRoutes';

const App: React.FC = () => (
  <ConfigProvider
    theme={{
      token: {
        colorPrimary: '#1890ff',
      },
    }}
  >
    <AppRoutes />
  </ConfigProvider>
);

export default App;
