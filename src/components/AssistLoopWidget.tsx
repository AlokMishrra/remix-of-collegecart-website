import { useEffect } from "react";

/**
 * AssistLoopWidget
 *
 * Equivalent of the Next.js <Script strategy="afterInteractive" onLoad={...} />
 * pattern, adapted for Vite + React.
 *
 * It dynamically inserts the AssistLoop script tag after the page has mounted,
 * then calls window.AssistLoopWidget.init() once the script finishes loading.
 * The agentId is pulled from the VITE_ASSISTLOOP_AGENT_ID env variable.
 */
const AssistLoopWidget = () => {
    useEffect(() => {
        const agentId = import.meta.env.VITE_ASSISTLOOP_AGENT_ID as string | undefined;

        if (!agentId) {
            if (import.meta.env.DEV) {
                console.warn(
                    "[AssistLoopWidget] VITE_ASSISTLOOP_AGENT_ID is not set. Widget will not be initialised."
                );
            }
            return;
        }

        // Avoid double-loading if the script already exists in the DOM
        if (document.querySelector('script[src="https://assistloop.ai/assistloop-widget.js"]')) {
            window.AssistLoopWidget?.init({ agentId });
            return;
        }

        const script = document.createElement("script");
        script.src = "https://assistloop.ai/assistloop-widget.js";
        script.async = true;

        script.onload = () => {
            window.AssistLoopWidget?.init({ agentId });
        };

        script.onerror = () => {
            if (import.meta.env.DEV) {
                console.error("[AssistLoopWidget] Failed to load the AssistLoop widget script.");
            }
        };

        document.body.appendChild(script);

        // Cleanup: remove the script when the component unmounts (e.g. HMR)
        return () => {
            document.body.removeChild(script);
        };
    }, []);

    return null;
};

export default AssistLoopWidget;

// ---------------------------------------------------------------------------
// Augment the global Window type so TypeScript knows about AssistLoopWidget
// ---------------------------------------------------------------------------
declare global {
    interface Window {
        AssistLoopWidget?: {
            init: (options: { agentId: string }) => void;
        };
    }
}
