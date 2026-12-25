'use client'

import { useState } from "react";
import { Power } from "lucide-react"; 

function PowerButton(): React.ReactNode {

    const [on, setOn] = useState<boolean>(false);

    return(
        <button
            type="button"
            role="switch"
            aria-checked={on}
            onClick={() => setOn((prev) => !prev)}
            className="flex min-h-11 min-w-11 items-end
                justify-center gap-2 focus-visible:outline-2
                focus-visible:outline-offset-2 hover:cursor-pointer
                p-4 font-light text-[10px] md:text-detail"
        >
            <span className="sr-only">Power</span>
            <Power color={on ? "var(--color-redorange)" : "var(--color-isabella)"} className="size-5 md:size-8" />
            <span 
                aria-hidden="true"
                className="w-8 text-center"
            >{on ? "ON" : "OFF"}</span>
        </button>
    );
}

export default PowerButton;