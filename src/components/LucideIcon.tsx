import * as Icons from 'lucide-react';

interface LucideIconProps {
  name: string;
  className?: string;
  size?: number;
}

export default function LucideIcon({ name, className = '', size = 24 }: LucideIconProps) {
  // Map our custom icon strings to actual Lucide component names
  let lucideName = name;
  if (name === 'Waves') lucideName = 'Waves';
  if (name === 'IceCream') lucideName = 'IceCream';
  if (name === 'Sunset') lucideName = 'Sunset';
  if (name === 'Sun') lucideName = 'Sun';
  if (name === 'CloudSun') lucideName = 'CloudSun';
  if (name === 'Coffee') lucideName = 'Coffee';
  if (name === 'Heart') lucideName = 'Heart';
  if (name === 'Wind') lucideName = 'Wind';
  if (name === 'Moon') lucideName = 'Moon';

  // Fallback to a standard icon if the name doesn't match
  const IconComponent = (Icons as any)[lucideName] || Icons.HelpCircle;

  return <IconComponent className={className} size={size} />;
}
