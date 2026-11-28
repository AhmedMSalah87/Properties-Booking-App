import { developmentEnv } from './environment-modes/development.js';
import { productionEnv } from './environment-modes/production.js';
import { Environmentariables } from './environment.interface.js';

const environments: Record<string, () => Environmentariables> = {
  development: developmentEnv,
  production: productionEnv,
};

export default () => {
  const nodeEnv = process.env.NODE_ENV as string;
  const getEnvToLoad = environments[nodeEnv];
  return getEnvToLoad();
};
