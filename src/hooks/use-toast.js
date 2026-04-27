import { useState } from "react";

export function useToast() {
  const [message, setMessage] = useState("");

  const toast = ({ title }) => {
    setMessage(title);
    setTimeout(() => setMessage(""), 3000);
  };

  return { toast, message };
}