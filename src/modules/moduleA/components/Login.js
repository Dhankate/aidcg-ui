import { Button } from 'antd';
import { LoginOutlined } from '@ant-design/icons';
import AuthService from '../auth/authService';

const Login = () => {
  return (
    <div>
      <Button
        type="primary"
        icon={<LoginOutlined />}
        onClick={() => AuthService.redirectToLogin()}
        style={{ marginTop: 20 }}
      >
        Login with PingID
      </Button>
    </div>
  );
};

export default Login;
