import { useState } from "react";

const DEMO = {
  employee: { email: "employee1@gmail.com", password: "12345" },
  admin: { email: "admin@me.com", password: "123" },
};

const EyeIcon = ({ open }) => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
    <path d="M2.5 12s3.5-6.5 9.5-6.5S21.5 12 21.5 12s-3.5 6.5-9.5 6.5S2.5 12 2.5 12Z" />
    <circle cx="12" cy="12" r="2.6" />
    {!open && <line x1="3" y1="3" x2="21" y2="21" />}
  </svg>
);

const Login = ({ handleLogin }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("employee");
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(true);

  const submitHandler = (e) => {
    e.preventDefault();
    handleLogin(email.trim(), password);
    setEmail("");
    setPassword("");
  };

  const selectRole = (next) => {
    setRole(next);
    setEmail(DEMO[next].email);
    setPassword(DEMO[next].password);
  };

  return (
    <div className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-[#f3f1fb] p-3 sm:p-6 lg:p-10">
      {/* Faint decorative line art on the page background */}
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full"
        viewBox="0 0 1200 800"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <g fill="none" stroke="#8a7bb6" strokeWidth="1.4" opacity="0.35">
          <path d="M-50 250 C 200 120, 420 420, 700 240 S 1150 60, 1300 220" />
          <path d="M-40 560 C 260 660, 380 300, 640 460 S 980 720, 1250 520" />
          <path d="M120 -40 C 60 220, 380 300, 520 120 S 900 -40, 1080 120" />
          <path d="M-60 700 C 300 760, 560 560, 760 700 S 1080 820, 1260 640" />
        </g>
      </svg>

      {/* Gradient canvas card */}
      <div className="login-canvas relative flex w-full max-w-295 items-center justify-center overflow-hidden rounded-[30px] px-4 py-24 shadow-[0_40px_90px_-30px_rgba(25,22,213,0.6)] sm:rounded-[44px] sm:px-6 lg:h-[min(87vh,780px)] lg:py-0">
        {/* Gradient / silk art */}
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <div className="login-blob login-blob--blue" />
          <div className="login-blob login-blob--purple" />
          <div className="login-blob login-blob--light" />
          <div className="login-blob login-blob--deep" />
          <div className="login-ribbon" />
        </div>

        {/* Top bar */}
        <div className="absolute inset-x-0 top-0 z-20 flex items-center justify-between px-6 py-5 sm:px-9 sm:py-7">
          <div className="flex items-center gap-2.5 text-white">
            <span className="grid h-8 w-8 place-items-center rounded-[10px] border border-white/40 bg-white/15 backdrop-blur">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 21V6l8-3 8 3v15" />
                <path d="M9 21v-5h6v5" />
                <path d="M9 10h.01M15 10h.01" />
              </svg>
            </span>
            <span className="text-[15px] font-semibold tracking-[0.35em]">EMS</span>
          </div>

          {/* <button
            type="button"
            className="group flex items-center gap-2 text-[12px] font-medium tracking-[0.25em] text-white/90 transition hover:text-white"
          >
            <span className="flex flex-col gap-[3px]">
              <span className="h-[1.5px] w-4 rounded bg-white/90" />
              <span className="h-[1.5px] w-4 rounded bg-white/90" />
              <span className="h-[1.5px] w-4 rounded bg-white/90" />
            </span>
            MENU
          </button> */}
        </div>

        {/* Frosted glass form panel */}
        <div className="relative z-10 w-full max-w-100 rounded-[22px] border border-white/25 bg-white/10 px-6 py-7 shadow-[0_24px_60px_-20px_rgba(10,0,60,0.6)] backdrop-blur-2xl sm:px-8 sm:py-8">
          <div className="text-center">
            <h1 className="text-[26px] font-medium tracking-[0.22em] text-white">LOGIN</h1>
            <p className="mt-1 text-[12px] text-white/70">Enter your credentials to login</p>
          </div>

          {/* Role toggle */}
          <div className="mx-auto mt-5 flex w-fit items-center rounded-full bg-white/15 p-1 backdrop-blur">
            {["employee", "admin"].map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => selectRole(r)}
                className={`rounded-full px-4 py-1 text-[11px] font-semibold capitalize transition ${
                  role === r
                    ? "bg-white/85 text-[#2b2170] shadow-sm"
                    : "text-white/80 hover:text-white"
                }`}
              >
                {r}
              </button>
            ))}
          </div>

          <form onSubmit={submitHandler} className="mt-5 space-y-3.5">
            <div>
              <label htmlFor="login-email" className="mb-1 block text-[11.5px] font-medium text-white/85">
                Email
              </label>
              <input
                id="login-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="w-full rounded-full border border-white/40 bg-[#eef3ff] px-5 py-2.5 text-[13px] text-[#0d085a] outline-none transition placeholder:text-[#8a93b5] focus:border-white focus:ring-2 focus:ring-white/60"
              />
            </div>

            <div>
              <label htmlFor="login-password" className="mb-1 block text-[11.5px] font-medium text-white/85">
                Password
              </label>
              <div className="relative">
                <input
                  id="login-password"
                  type={showPassword ? "text" : "password"}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="w-full rounded-full border border-white/40 bg-[#eef3ff] py-2.5 pl-5 pr-11 text-[13px] text-[#0d085a] outline-none transition placeholder:text-[#8a93b5] focus:border-white focus:ring-2 focus:ring-white/60"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#6b7398] transition hover:text-[#2b2170]"
                >
                  <EyeIcon open={showPassword} />
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between text-[11px] text-white/80">
              <label className="flex cursor-pointer select-none items-center gap-2">
                <input
                  type="checkbox"
                  checked={remember}
                  onChange={(e) => setRemember(e.target.checked)}
                  className="peer sr-only"
                />
                <span className="grid h-3.5 w-3.5 place-items-center rounded-[3px] border border-white/60 bg-white/10 transition peer-checked:bg-white/85 peer-focus-visible:ring-2 peer-focus-visible:ring-white/60">
                  {remember && (
                    <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="#2b2170" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                  )}
                </span>
                Remember me
              </label>
              {/* <button type="button" className="underline-offset-2 transition hover:text-white hover:underline">
                Forgot Password?
              </button> */}
            </div>

            <button
              type="submit"
              className="relative mt-1 w-full overflow-hidden rounded-full bg-gradient-to-r from-[#a9c3f2] via-[#eaf1ff] to-[#9db8ee] py-2.5 text-[13px] font-semibold text-[#2b2170] shadow-[0_10px_30px_-8px_rgba(150,170,255,0.9)] transition hover:brightness-105 active:scale-[0.99]"
            >
              <span className="pointer-events-none absolute left-1/2 top-1/2 h-12 w-24 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#ff9d7a]/50 blur-2xl" />
              <span className="relative">Login</span>
            </button>
          </form>

          {/* <p className="mt-5 text-center text-[11.5px] text-white/70">
            Don&apos;t have an account?{" "}
            <button type="button" className="font-medium text-white underline underline-offset-2 transition hover:text-white/90">
              Register
            </button>
          </p> */}
        </div>
      </div>
    </div>
  );
};

export default Login;
