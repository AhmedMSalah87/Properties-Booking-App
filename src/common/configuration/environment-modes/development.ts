import { Environmentariables } from '../environment.interface.js';
import { defaultEnv } from './default.js';

export const developmentEnv = (): Environmentariables => ({
  ...defaultEnv(),
});
