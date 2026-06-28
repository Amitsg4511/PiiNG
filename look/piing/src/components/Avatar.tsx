type AvatarProps = {
  name: string;
  size?: 'default' | 'small' | 'tiny';
};

function getInitials(name: string) {
  return name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2);
}

export function Avatar({ name, size = 'default' }: AvatarProps) {
  const className = size === 'default' ? 'avatar' : `avatar ${size}`;

  return (
    <div className={className} aria-hidden="true">
      {getInitials(name)}
    </div>
  );
}
