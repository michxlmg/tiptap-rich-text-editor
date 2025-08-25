import { type FC } from 'react';
import { Baseline } from 'lucide-react';
import { BaseColorMenu } from '../../components';

export const ColorMenu: FC = () => {
  return (
    <BaseColorMenu
      type="text"
      icon={<Baseline size={16} />}
      ariaLabel="Color de texto"
      defaultColor="#000000"
    />
  );
};
