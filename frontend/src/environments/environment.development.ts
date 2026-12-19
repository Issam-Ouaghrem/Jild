// Every backend call goes through the API Gateway, never to a microservice directly.
export const environment = {
  production: false,
  gatewayUrl: 'http://localhost:7777',
};
