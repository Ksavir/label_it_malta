/**
 * Button — a server component. Variants follow the same naming as the
 * vanilla CSS but with cleaner composition.
 */
export default function Button({
  as: Tag = 'a',
  variant = 'primary',
  size = 'md',
  block = false,
  href,
  type = 'button',
  className = '',
  children,
  ...rest
}) {
  const cls = [
    'btn',
    variant === 'primary' && 'btn-primary',
    variant === 'dark'    && 'btn-dark',
    variant === 'ghost'   && 'btn-ghost',
    size === 'sm'         && 'btn-sm',
    size === 'lg'         && 'btn-lg',
    block                 && 'btn-block',
    className,
  ].filter(Boolean).join(' ');

  const isAnchor = Tag === 'a';
  const isButton = Tag === 'button';

  return (
    <Tag
      href={isAnchor ? href : href}
      type={isButton ? type : undefined}
      className={cls}
      {...rest}
    >
      {children}
    </Tag>
  );
}
