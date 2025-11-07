import React from 'react';
import { Card, Avatar } from 'antd';
import { UserOutlined } from '@ant-design/icons';

const { Meta } = Card;

const UserCard: React.FC = () => (
  <Card
    style={{ width: 300 }}
    cover={
      <img
        alt="cover"
        src="https://images.unsplash.com/photo-1503264116251-35a269479413"
      />
    }
  >
    <Meta
      avatar={<Avatar icon={<UserOutlined />} />}
      title="John Doe"
      description="Frontend Developer at XYZ Corp"
    />
  </Card>
);

export default UserCard;
