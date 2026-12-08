export const devServer = {
  host: "localhost",
  port: 1111,
} as const;

export const devServerUrl = `http://${devServer.host}:${devServer.port}`;
