/** Avatar bubble used in reviews and FAQ. */
export default function Avatar({ initial, color = '#F4BB01' }) {
  return (
    <span className="avatar" style={{ '--c': color }} aria-hidden="true">
      {initial}
    </span>
  );
}
