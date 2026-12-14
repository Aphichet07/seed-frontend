/**
 * Left vertical showcase collage panel matching Figma node 411:225 + 453:372.
 * Reusable across Login, Sign Up, and OTP pages.
 */
export function AuthVisualBanner() {
  return (
    <aside
      aria-hidden="true"
      className="relative hidden lg:block lg:w-[400px] xl:w-[434px] shrink-0 min-h-screen bg-black overflow-hidden select-none"
    >
      {/* Bento photo collage grid */}
      <div className="grid grid-cols-12 gap-3 p-3.5 h-full min-h-screen opacity-75">
        {/* Row 1 */}
        <div className="col-span-4 h-[230px] overflow-hidden rounded-[18px]">
          <img
            src="/assets/auth/collage-app.png"
            alt=""
            className="h-full w-full object-cover"
          />
        </div>
        <div className="col-span-8 h-[230px] overflow-hidden rounded-[28px]">
          <img
            src="/assets/auth/collage-board.png"
            alt=""
            className="h-full w-full object-cover"
          />
        </div>

        {/* Row 2 */}
        <div className="col-span-4 h-[235px] overflow-hidden rounded-[18px]">
          <img
            src="/assets/auth/collage-iot.png"
            alt=""
            className="h-full w-full object-cover"
          />
        </div>
        <div className="col-span-8 h-[235px] overflow-hidden rounded-[28px]">
          <img
            src="/assets/auth/collage-app.png"
            alt=""
            className="h-full w-full object-cover"
          />
        </div>

        {/* Row 3 */}
        <div className="col-span-8 h-[240px] overflow-hidden rounded-[28px]">
          <img
            src="/assets/auth/collage-iot.png"
            alt=""
            className="h-full w-full object-cover"
          />
        </div>
        <div className="col-span-4 h-[240px] overflow-hidden rounded-[18px]">
          <img
            src="/assets/auth/collage-app.png"
            alt=""
            className="h-full w-full object-cover"
          />
        </div>

        {/* Row 4 */}
        <div className="col-span-8 h-[235px] overflow-hidden rounded-[28px]">
          <img
            src="/assets/auth/collage-standout.png"
            alt=""
            className="h-full w-full object-cover"
          />
        </div>
        <div className="col-span-4 h-[235px] overflow-hidden rounded-[18px]">
          <img
            src="/assets/auth/collage-iot.png"
            alt=""
            className="h-full w-full object-cover"
          />
        </div>
      </div>

      {/* Dark-to-Blue vertical gradient overlay (Figma node 453:372) */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(0, 0, 0, 0.5) 0%, rgba(29, 108, 226, 0.5) 100%)",
        }}
      />
    </aside>
  );
}
