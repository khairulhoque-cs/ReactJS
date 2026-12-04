import { useState, useCallback, useEffect, useRef } from "react"

function App() {
  const [length, setLength] = useState(8);
  const [numberAllowed, setNumberAllowed] = useState(false);
  const [charAllowed, setCharAllowed] = useState(false);
  const [password, setPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [copied, setCopied] = useState(false);

  //useRef hook
  const passwordRef = useRef(null)

  // Generate a new password
  const passwordGenerator = useCallback(() => {
    let pass = "";
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";

    if(numberAllowed) {
      str += "0123456789";
    }
    if(charAllowed) {
      str += "!@#$%^&*-_+=[]{}()`~";
    }

    for(let i = 1; i <= length; i++) {
      let charIndex = Math.floor(Math.random() * str.length + 1) 
      pass += str.charAt(charIndex);
    }

    setPassword(pass);
    setCopied(false);

  }, [length, numberAllowed, charAllowed, setPassword])

  // Copy password to clipboard
  const copyPasswordToClipboard = async () => {
    if (!password) return;

    try {
      await navigator.clipboard.writeText(password);
      setCopied(true);
    } catch (error) {
      passwordRef.current?.select();
      document.execCommand("copy");
      setCopied(true);
    }
  };

  // const copyPasswordToClipboard = useCallback(() => {
  //   passwordRef.current?.select();
  //   passwordRef.current?.setSelectionRange(0, length)
  //   window.navigator.clipboard.writeText(password)
  // }, [password])

  // Generate password whenever settings change
  useEffect(() => {
    passwordGenerator()
  }, [length, numberAllowed, charAllowed, passwordGenerator])

  // Simple password strength indicator
  const strength =
    length < 8
      ? "Weak"
      : length < 12
        ? "Medium"
        : length < 16
          ? "Strong"
          : "Very Strong";

  const strengthColor = {
    Weak: "bg-red-500",
    Medium: "bg-yellow-500",
    Strong: "bg-green-500",
    "Very Strong": "bg-emerald-400",
  };

  return (
    <main className="min-h-screen bg-slate-950 px-4 py-10 sm:py-16">
      <div className="mx-auto w-full max-w-lg">

        {/* Header */}
        <header className="mb-8 text-center">
          <div className="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-indigo-500/15 text-3xl text-indigo-400">
            🔐
          </div>

          <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Password Generator
          </h1>

          <p className="mt-3 text-sm text-slate-400 sm:text-base">
            Create strong and secure passwords in seconds.
          </p>
        </header>

        {/* Main Card */}
        <section className="rounded-2xl border border-slate-800 bg-slate-900 p-5 shadow-2xl shadow-black/20 sm:p-8">

          {/* Password Output */}
          <div>
            <label
              htmlFor="password"
              className="mb-3 block text-sm font-medium text-slate-300"
            >
              Your generated password
            </label>

            <div className="flex min-w-0 items-center gap-2 rounded-xl border border-slate-700 bg-slate-950 p-2">
              <input
                id="password"
                ref={passwordRef}
                type={showPassword ? "text" : "password"}
                value={password}
                readOnly
                className="min-w-0 flex-1 bg-transparent px-2 py-2 font-mono text-sm text-indigo-300 outline-none sm:text-base"
                aria-label="Generated password"
              />

              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                className="rounded-lg px-3 py-2 text-xs font-medium text-slate-400 transition hover:bg-slate-800 hover:text-white"
              >
                {showPassword ? "Hide" : "Show"}
              </button>

              <button
                type="button"
                onClick={copyPasswordToClipboard}
                className={`shrink-0 rounded-lg px-3 py-2 text-xs font-semibold transition sm:px-4 ${
                  copied
                    ? "bg-emerald-500 text-white"
                    : "bg-indigo-500 text-white hover:bg-indigo-600"
                }`}
              >
                {copied ? "Copied!" : "Copy"}
              </button>
            </div>
          </div>

          {/* Password Strength */}
          <div className="mt-5">
            <div className="mb-2 flex items-center justify-between text-xs">
              <span className="text-slate-400">Password strength</span>

              <span className="font-semibold text-slate-200">
                {strength}
              </span>
            </div>

            <div className="h-2 overflow-hidden rounded-full bg-slate-700">
              <div
                className={`h-full rounded-full transition-all duration-300 ${strengthColor[strength]}`}
                style={{
                  width:
                    strength === "Weak"
                      ? "25%"
                      : strength === "Medium"
                        ? "50%"
                        : strength === "Strong"
                          ? "75%"
                          : "100%",
                }}
              />
            </div>
          </div>

          {/* Password Length */}
          <div className="mt-8">
            <div className="mb-4 flex items-center justify-between">
              <label
                htmlFor="length"
                className="text-sm font-medium text-slate-300"
              >
                Password length
              </label>

              <span className="rounded-lg bg-indigo-500/15 px-3 py-1 text-sm font-bold text-indigo-400">
                {length}
              </span>
            </div>

            <input
              id="length"
              type="range"
              min="8"
              max="50"
              value={length}
              onChange={(e) => setLength(Number(e.target.value))}
              className="h-2 w-full cursor-pointer appearance-none rounded-full bg-slate-700 accent-indigo-500"
            />

            <div className="mt-2 flex justify-between text-xs text-slate-500">
              <span>8 characters</span>
              <span>50 characters</span>
            </div>
          </div>

          {/* Options */}
          <div className="mt-8">
            <h2 className="mb-4 text-sm font-medium text-slate-300">
              Include in password
            </h2>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <label
                htmlFor="numbers"
                className="flex cursor-pointer items-center gap-3 rounded-xl border border-slate-700 bg-slate-800/50 p-4 transition hover:border-indigo-500"
              >
                <input
                  id="numbers"
                  type="checkbox"
                  checked={numberAllowed}
                  onChange={(e) => setNumberAllowed(e.target.checked)}
                  className="h-4 w-4 cursor-pointer accent-indigo-500"
                />

                <div>
                  <p className="text-sm font-medium text-white">
                    Numbers
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    0–9
                  </p>
                </div>
              </label>

              <label
                htmlFor="characters"
                className="flex cursor-pointer items-center gap-3 rounded-xl border border-slate-700 bg-slate-800/50 p-4 transition hover:border-indigo-500"
              >
                <input
                  id="characters"
                  type="checkbox"
                  checked={charAllowed}
                  onChange={(e) => setCharAllowed(e.target.checked)}
                  className="h-4 w-4 cursor-pointer accent-indigo-500"
                />

                <div>
                  <p className="text-sm font-medium text-white">
                    Special characters
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    @ # $ % &amp; *
                  </p>
                </div>
              </label>
            </div>
          </div>

          {/* Generate Button */}
          <button
            type="button"
            onClick={passwordGenerator}
            className="mt-8 flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-500 px-5 py-4 text-sm font-semibold text-white transition hover:bg-indigo-600 active:scale-[0.98]"
          >
            <span>↻</span>
            Generate New Password
          </button>
        </section>

        <footer className="mt-6 text-center text-xs text-slate-500">
          Your password is generated locally in your browser.
        </footer>
      </div>
    </main>
  );
}

export default App
