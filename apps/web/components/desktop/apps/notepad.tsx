"use client";

import React, { useState } from "react";

const LETTER_TEXT = `Dear Cam,

Happy Anniversary! ❤️

I wanted to make something unique to celebrate us and how much you mean to me.
Looking back at the past two years, every single memory we've shared makes me smile.
I hope you love this little trip down memory lane!

Forever yours.`;

export function NotepadApp() {
  const [content, setContent] = useState(LETTER_TEXT);
  return (
    <div className="flex flex-col h-full font-mono text-xs text-green-950 min-h-[250px]">
      <div className="border-b border-zinc-200 px-2 py-1 bg-zinc-100 flex gap-4 text-[10px] text-zinc-500 select-none">
        <span>File</span>
        <span>Edit</span>
        <span>Format</span>
        <span>Help</span>
      </div>
      <textarea
        value={content}
        onChange={(e) => setContent(e.target.value)}
        className="w-full flex-1 p-2 focus:outline-none bg-white font-mono leading-relaxed resize-none"
      />
    </div>
  );
}
