export const Button = ({ label, onClick, variant = 'primary', disabled }) => {
  let classes = '';
  switch (variant) {
    case 'icon':
      classes = 'mt-4 p-2 hover:bg-slate-100/50 rounded-full';
      break;
    default:
      classes =
        'mt-4 px-6 py-2 bg-slate-200 cursor-pointer text-fuchsia-900 rounded-md disabled:cursor-not-allowed disabled:bg-gray-400 disabled:text-fuchsia-200';
  }

  return (
    <button onClick={onClick} className={classes} disabled={disabled}>
      {label}
    </button>
  );
};
