import { Role } from '@shared/constants/roles';
import { Permissions } from '@shared/constants/permissions';

export const hasPermission = (role: Role, action: keyof typeof Permissions): boolean => {
  return Permissions[action].includes(role);
};
