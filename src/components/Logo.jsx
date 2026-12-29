const LOGO_URL =
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ6IW2Rhw0_0gI3okYpmLf8XFayCUwRTyZ1YA&s";

const Logo = () => (
  <span className="flex items-center gap-2">
    {/* The file has an off-white background; this drops it into the page. */}
    <img
      src={LOGO_URL}
      alt=""
      width={32}
      height={32}
      className="h-8 w-8 object-contain mix-blend-multiply brightness-110"
    />
    <span className="text-lg font-semibold leading-none">SmartPledge</span>
  </span>
);

export default Logo;
