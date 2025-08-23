import { useEffect, useRef, useState } from "react";
import { FaPlus } from "react-icons/fa";
import { FaArrowUp } from "react-icons/fa6";
import "./ChatBar.css";

export default function ChatBar({ onSubmit }) {
  const [value, setValue] = useState("");
  const [isSending, setIsSending] = useState(false);
  const taRef = useRef(null);

  // Auto-grow textarea
  useEffect(() => {
    const ta = taRef.current;
    if (!ta) return;
    ta.style.height = "0px";
    const next = Math.min(240, ta.scrollHeight);
    ta.style.height = next + "px";
  }, [value]);

  function handleKeyDown(e) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      send();
    }
  }

  async function send() {
    const text = value.trim();
    if (!text || isSending) return;
    try {
      setIsSending(true);
      await onSubmit?.(text);
      setValue("");
    } finally {
      setIsSending(false);
    }
  }

  function handleSubmit(e) {
    e.preventDefault();
    send();
  }

  return (
    <div className="jg-chatwrap slide-up">
      <form className="jg-input-surface" onSubmit={handleSubmit} aria-label="JaGedo AI chat input">
        {/* Attachment on left */}
        <button
          className="jg-attachbtn"
          type="button"
          title="Attach file"
          aria-label="Attach file"
        >
          <FaPlus />
        </button>

        <textarea
          ref={taRef}
          className="jg-textarea"
          placeholder="Ask JaGedo anything construction..."
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={handleKeyDown}
          rows={1}
        />

        {/* Send on right */}
        <button
          className="jg-sendbtn"
          type="submit"
          disabled={!value.trim() || isSending}
          aria-label="Send"
        >
          <FaArrowUp />
        </button>
      </form>
    </div>
  );
}
