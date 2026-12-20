export interface UserAvatarProps {
  photo?: string;
  name: string;
  initials?: string;
  color?: string;
  size?: 'sm' | 'md' | 'lg';
}

export default function UserAvatar({ photo, name, initials, color, size = 'md' }: UserAvatarProps) {
  const sizes = {
    sm: { w: 24, h: 24, textSize: 'text-xs' },
    md: { w: 32, h: 32, textSize: 'text-sm' },
    lg: { w: 40, h: 40, textSize: 'text-base' },
  }[size];

  if (photo) {
    return (
      <div style={{ width: sizes.w, height: sizes.h, borderRadius: '50%', overflow: 'hidden', flexShrink: 0 }}>
        <img src={photo} alt={name} width={sizes.w} height={sizes.h} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
      </div>
    );
  }

  const displayInitials = initials || name.split(' ').map((n) => n[0]).join('').toUpperCase().slice(0, 2);

  return (
    <div
      style={{
        width: sizes.w,
        height: sizes.h,
        borderRadius: '50%',
        backgroundColor: color || '#6B7280',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: 'white',
        fontWeight: '600',
        flexShrink: 0,
        fontSize: size === 'sm' ? '12px' : size === 'md' ? '14px' : '16px',
      }}
    >
      {displayInitials}
    </div>
  );
}
