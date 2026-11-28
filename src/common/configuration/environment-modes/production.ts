import { Environmentariables } from '../environment.interface.js';
import { defaultEnv } from './default.js';

export const productionEnv = (): Environmentariables => ({
  ...defaultEnv(),
  port: 5000,
});
