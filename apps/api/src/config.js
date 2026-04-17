export const config = {
  port: Number(process.env.PORT || 3001),
  allowedOrigin: process.env.ALLOWED_ORIGIN || "*"
};
