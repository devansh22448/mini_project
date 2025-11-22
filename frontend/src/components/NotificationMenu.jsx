import React from "react";

export default function NotificationMenu({ open }) {
  if (!open) return null;

  return (
    <div
      className="
        absolute 
        right-0 
        mt-2 
        w-80 
        max-w-xs 
        sm:max-w-sm
        rounded-xl 
        bg-white 
        shadow-lg 
        ring-1 
        ring-gray-100 
        p-4
        animate-fade-slide
        z-50
      "
      style={{
        // ensures it never overflows mobile screen
        transformOrigin: "top right",
      }}
    >
      <h4 className="text-sm font-semibold text-askit-text mb-3">
        Notifications
      </h4>

      <div className="space-y-3 text-sm text-askit-text">
        <div className="flex items-start gap-2">
          <span className="inline-block w-2 h-2 rounded-full bg-askit-red mt-2" />
          <p>
            <strong>Alex</strong> commented on your question{" "}
            <span className="text-askit-light-text">· 2m ago</span>
          </p>
        </div>

        <div className="flex items-start gap-2">
          <span className="inline-block w-2 h-2 rounded-full bg-askit-red/60 mt-2" />
          <p>
            <strong>Maria</strong> posted a new answer{" "}
            <span className="text-askit-light-text">· 10m ago</span>
          </p>
        </div>

        <div className="flex items-start gap-2">
          <span className="inline-block w-2 h-2 rounded-full bg-askit-dark-cream mt-2" />
          <p>
            Your question is trending{" "}
            <span className="text-askit-light-text">· 1h ago</span>
          </p>
        </div>
      </div>
    </div>
  );
}
