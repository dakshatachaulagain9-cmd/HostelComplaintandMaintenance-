const variants = {
  primary: "bg-[#4f7a3a] text-white hover:bg-[#3f632e]",
  outline: "border border-[#4f7a3a] text-[#3f632e] hover:bg-[#eef4e4]",
  ghost: "text-slate-700 hover:bg-slate-100",
  light: "bg-white text-[#3f632e] hover:bg-[#eef4e4]",
  danger: "bg-red-600 text-white hover:bg-red-700",
};

export default function Button({
  as: Component = "button",
  variant = "primary",
  className = "",
  children,
  ...props
}) {
  return (
    <Component
      className={`inline-flex min-h-11 items-center justify-center rounded-lg px-5 text-base font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-60 ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </Component>
  );
}