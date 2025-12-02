import React, { useState, useEffect, useRef } from "react";

export const TerminalApp = () => {
  const [input, setInput] = useState("");
  const [history, setHistory] = useState([
    { type: "system", content: "Welcome to DevOS v1.0.0" },
    { type: "system", content: "Type 'help' to see available commands." },
  ]);
  const inputRef = useRef(null);
  const bottomRef = useRef(null);

  // Auto-scroll ke bawah saat ada output baru
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [history]);

  // Agar user langsung bisa ngetik saat window dibuka
  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  // Logic pemroses Command
  const handleCommand = (cmd) => {
    const args = cmd.trim().toLowerCase().split(" ");
    const command = args[0];

    let output = "";

    switch (command) {
      case "help":
        output = (
          <div className="space-y-1">
            <p>Available commands:</p>
            <ul className="pl-4 list-disc text-blue-400">
              <li>
                <span className="text-yellow-400">about</span> - Who am I?
              </li>
              <li>
                <span className="text-yellow-400">projects</span> - View my work
              </li>
              <li>
                <span className="text-yellow-400">skills</span> - Technical capabilities
              </li>
              <li>
                <span className="text-yellow-400">contact</span> - Get in touch
              </li>
              <li>
                <span className="text-yellow-400">clear</span> - Clear terminal
              </li>
            </ul>
          </div>
        );
        break;
      case "about":
        output = "I am a Fullstack Developer focused on React ecosystem. I build complex web apps.";
        break;
      case "skills":
        output = "React, Tailwind, Node.js, Next.js, TypeScript, Docker, AWS.";
        break;
      case "contact":
        output = "Email: dev@example.com | Github: @username";
        break;
      case "clear":
        setHistory([]);
        return; // Khusus clear, kita return langsung
      case "":
        output = "";
        break;
      default:
        output = `Command not found: ${command}. Type 'help' for assistance.`;
    }

    // Tambahkan ke history
    setHistory((prev) => [...prev, { type: "command", content: cmd }, { type: "output", content: output }]);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      handleCommand(input);
      setInput("");
    }
  };

  return (
    <div
      className="h-full w-full bg-slate-950 font-mono text-sm p-4 overflow-y-auto custom-scrollbar"
      onClick={() => inputRef.current?.focus()} // Klik dimanapun fokus ke input
    >
      {/* Output History */}
      <div className="space-y-2 mb-2">
        {history.map((line, i) => (
          <div key={i} className={line.type === "command" ? "text-yellow-400 font-bold mt-4" : "text-green-400"}>
            {line.type === "command" && <span className="text-blue-500 mr-2">➜ ~</span>}
            {line.content}
          </div>
        ))}
      </div>

      {/* Input Area */}
      <div className="flex items-center text-yellow-400 font-bold">
        <span className="text-blue-500 mr-2">➜ ~</span>
        <input
          ref={inputRef}
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          className="flex-1 bg-transparent outline-none border-none text-yellow-400 placeholder-slate-600"
          autoComplete="off"
          autoFocus
        />
      </div>
      <div ref={bottomRef} />
    </div>
  );
};
