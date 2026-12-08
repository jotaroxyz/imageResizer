export type ImageInterface = {
  name: string;
  type: string;
  path: string;
  buffer: ArrayBuffer;
};

export type ResizePayload = {
  height: number;
  width: number;
};

export type IpcInvokeChannel = "app:reload" | "app:send-image" | "app:resize-image";

export type IpcInvokeArgs = {
  "app:reload": [];
  "app:send-image": [payload: ImageInterface];
  "app:resize-image": [payload: ResizePayload];
};

export type IpcEventChannel = "react:send-image";

export type IpcEventPayloads = {
  "react:send-image": ImageInterface;
};

export type IpcRenderer = {
  invoke: <Channel extends IpcInvokeChannel>(
    channel: Channel,
    ...args: IpcInvokeArgs[Channel]
  ) => Promise<void>;
  on: <Channel extends IpcEventChannel>(
    channel: Channel,
    listener: (data: IpcEventPayloads[Channel]) => void
  ) => () => void;
};

export type AppWindowApi = {
  ready: (id: string) => void;
  minimize: (id: string | null) => void;
  close: (id: string | null) => void;
};

export type UtilsApi = {
  getFilePath: (file: File) => string;
};
