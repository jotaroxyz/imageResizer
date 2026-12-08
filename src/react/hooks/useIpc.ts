import React from "react";
import type { IpcEventChannel, IpcEventPayloads } from "../../electron/types";

export function useIpc<Channel extends IpcEventChannel>(
  channel: Channel,
  callback: (data: IpcEventPayloads[Channel]) => void,
) {
  const callbackRef = React.useRef(callback);

  React.useLayoutEffect(() => {
    callbackRef.current = callback;
  }, [callback]);

  React.useEffect(() => {
    if (!window.ipcRenderer?.on) {
      console.warn("ipcRenderer is not available!");
      return;
    }

    const handler = (data: IpcEventPayloads[Channel]) => {
      callbackRef.current(data);
    };

    return window.ipcRenderer.on(channel, handler);
  }, [channel]);
}