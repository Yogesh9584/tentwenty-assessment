import { useState, useEffect, useRef } from "react";

const Dropdown = ({
  trigger,
  items = [],
  align = "right",
  className = "",
}) => {
  const [open, setOpen] = useState(false);
  const containerRef = useRef(null);

  useEffect(() => {
    if (!open) return;

    const handleClickOutside = (event) => {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [open]);

  const alignment =
    align === "left" ? "left-0 origin-top-left" : "right-0 origin-top-right";

  return (
    <div ref={containerRef} className={`relative inline-flex ${className}`}>
      <div onClick={() => setOpen((prev) => !prev)}>{trigger}</div>

      {open && (
        <div
          className={`absolute top-full mt-1 z-20 min-w-[140px] bg-surface border border-border rounded-lg shadow-md py-1 ${alignment}`}
          role="menu"
        >
          {items.map((item) => (
            <button
              key={item.label}
              type="button"
              role="menuitem"
              onClick={() => {
                setOpen(false);
                item.onClick?.();
              }}
              className={`w-full text-left px-4 py-2 text-sm transition
                ${item.danger
                  ? "text-danger-600 hover:bg-danger-50"
                  : "text-text-primary hover:bg-surface-muted"
                }
              `}
            >
              {item.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default Dropdown;
