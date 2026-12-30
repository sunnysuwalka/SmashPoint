import { useState } from "react";
import { useNavigate } from "react-router-dom";

import venue from "../assets/new hero.jpg"

const DEMO_OTP = "123456"; // remove once your OTP API is connected
const primary = "w-full rounded-full border border-turf-deep bg-volt py-3 font-jost text-lg font-semibold text-turf-deep transition hover:brightness-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-turf-deep disabled:cursor-not-allowed disabled:opacity-40";
const linkButton = "font-semibold text-turf underline underline-offset-4 disabled:opacity-40";
const box = "rounded-xl border-2 bg-white";

const Login = ({
  onSendOtp = async () => {},
  onVerifyOtp = async (phone, otp) => otp === DEMO_OTP,
}) => {
  const navigate = useNavigate();
  const [step, setStep] = useState("phone");
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  const sendOtp = async () => {
    setBusy(true);
    setMessage("");
    try {
      await onSendOtp(phone);
      setOtp("");
      setStep("otp");
      setMessage(`OTP sent to +91 ${phone}.`);
    } catch {
      setMessage("Could not send the OTP. Please try again.");
    } finally {
      setBusy(false);
    }
  };

  const verify = async () => {
    setBusy(true);
    setMessage("");
    try {
      if (await onVerifyOtp(phone, otp)) navigate("/profile", { replace: true });
      else setMessage("That OTP is incorrect. Check it and try again.");
    } catch {
      setMessage("Could not verify the OTP. Please try again.");
    } finally {
      setBusy(false);
    }
  };

  const submit = (e) => {
    e.preventDefault();
    if (step === "phone") sendOtp();
    else verify();
  };

  return (
    <main className="flex min-h-[100dvh] items-center justify-center bg-cream px-4 pb-8 pt-16 font-inter text-ink">
      <div className="grid w-full max-w-4xl overflow-hidden rounded-3xl bg-cream-chalk shadow-2xl shadow-turf-deep/20 md:grid-cols-2">
        {/* Venue photo: a banner on phones, a side panel on larger screens */}
        <div className="relative flex h-44 items-end bg-turf-deep bg-cover bg-center md:h-auto md:min-h-[32rem]" style={{ backgroundImage: `url("${venue}")` }}>
          <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-turf-deep via-turf-deep/50 to-transparent" />
          <div className="relative p-6 md:p-8">
            <p className="font-jost text-2xl font-semibold leading-tight text-cream-chalk md:text-4xl">Play Hard.<br />Chill Longer.</p>
            <p className="mt-2 text-sm text-volt">Cricket turf, pickleball and café</p>
          </div>
        </div>

        <form onSubmit={submit} className="flex flex-col justify-center px-6 py-8 md:px-10">
          <h1 className="font-jost text-3xl font-bold text-turf-deep sm:text-4xl">
            {step === "phone" ? "Welcome to the game" : "Check your phone"}
          </h1>
          <p className="mt-2 text-sm text-ink/70">
            {step === "phone" ? "Log in with your mobile number to book courts and order food." : `Enter the 6-digit OTP for +91 ${phone}.`}
          </p>

          <div className="mt-8">
            {step === "phone" ? (
              <label className="block text-sm font-medium">
                Mobile number
                <span className={`${box} mt-2 flex overflow-hidden border-cream-muted focus-within:border-turf`}>
                  <span className="flex items-center bg-cream px-4 font-semibold text-turf">+91</span>
                  <input key="phone" type="tel" inputMode="numeric" autoComplete="tel-national" autoFocus value={phone} placeholder="10-digit number"
                    onChange={(e) => setPhone(e.target.value.replace(/\D/g, "").slice(0, 10))}
                    className="min-w-0 flex-1 bg-transparent px-4 py-3 text-lg outline-none" />
                </span>
              </label>
            ) : (
              <label className="group relative block text-sm font-medium">
                OTP
                {/* One real input lies over six boxes, so paste and autofill still work */}
                <span aria-hidden="true" className="mt-2 grid grid-cols-6 gap-2">
                  {Array.from({ length: 6 }, (_, i) => (
                    <span key={i} className={`${box} flex h-12 items-center justify-center font-jost text-2xl font-semibold ${
                      i === Math.min(otp.length, 5) ? "border-cream-muted group-focus-within:border-turf" : "border-cream-muted"
                    }`}>
                      {otp[i]}
                    </span>
                  ))}
                </span>
                <input key="otp" type="text" inputMode="numeric" autoComplete="one-time-code" autoFocus value={otp}
                  onChange={(e) => setOtp(e.target.value.replace(/\D/g, "").slice(0, 6))}
                  className="absolute inset-x-0 bottom-0 h-12 w-full cursor-text opacity-0" />
              </label>
            )}
          </div>

          <p role="status" className="my-3 min-h-5 text-sm text-espresso">{message}</p>

          <button type="submit" className={primary}
            disabled={busy || (step === "phone" ? !/^[6-9]\d{9}$/.test(phone) : otp.length !== 6)}>
            {busy ? "Please wait" : step === "phone" ? "Send OTP" : "Verify and log in"}
          </button>

          {step === "otp" && (
            <div className="mt-5 flex justify-between text-sm">
              <button type="button" className={linkButton} onClick={() => { setStep("phone"); setMessage(""); }}>Change number</button>
              <button type="button" className={linkButton} disabled={busy} onClick={sendOtp}>Resend OTP</button>
            </div>
          )}
        </form>
      </div>
    </main>
  );
};

export default Login;