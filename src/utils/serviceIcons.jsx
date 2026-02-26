import { FiScissors, FiDroplet, FiWind } from 'react-icons/fi';
import { IoColorPaletteOutline } from 'react-icons/io5';
import { GiNails, GiFootprint } from 'react-icons/gi';

export const serviceIconMap = {
  scissors: FiScissors,
  palette:  IoColorPaletteOutline,
  nails:    GiNails,
  foot:     GiFootprint,
  wind:     FiWind,
  droplet:  FiDroplet,
};

export function ServiceIcon({ name, size = 22, className = '' }) {
  const Icon = serviceIconMap[name];
  if (!Icon) return null;
  return <Icon size={size} className={className} />;
}
