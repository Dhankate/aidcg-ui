import { message, notification } from 'antd';

type ToastType = 'success' | 'error' | 'info' | 'warning';

export const showMessage = (type: ToastType, content: string, duration = 3) => {
  message[type](content, duration);
};

export const showNotification = (
  type: ToastType,
  title: string,
  description: string,
  duration = 4.5
) => {
  notification[type]({
    message: title,
    description,
    duration,
  });
};
