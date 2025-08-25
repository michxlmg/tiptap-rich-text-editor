import { type FC } from 'react';
import { PaintBucket } from 'lucide-react';
import { BaseColorMenu } from '../../components';

export const HighlightMenu: FC = () => {
  return (
    <BaseColorMenu
      type="highlight"
      icon={<PaintBucket size={16} />}
      ariaLabel="Color de resaltado"
      defaultColor="#FDFD96"
    />
  );
};
