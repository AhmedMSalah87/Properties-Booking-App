import { Environmentariables } from '../environment.interface.js';
import { StringValue } from 'ms';

export const defaultEnv = (): Environmentariables => ({
  dbName: process.env.DB_NAME as string,
  dbPassword: process.env.DB_PASSWORD as string,
  port: parseInt(process.env.PORT as string),
  dbHost: process.env.DB_HOST as string,
  dbPort: parseInt(process.env.DB_PORT as string),
  dbUserName: process.env.DB_USERNAME as string,
  jwtSecretKey: process.env.JWT_SECRET_KEY as string,
  jwtAccessExpiresIn: process.env.JWT_ACCESS_EXPIRESIN as StringValue,
  jwtRefreshExpiresIn: process.env.JWT_REFRESH_EXPIRESIN as string,
  awsS3Region: process.env.AWS_S3_REGION as string,
  awsS3AccessKeyId: process.env.AWS_S3_ACCESS_KEY_ID as string,
  awsS3SecretAcessKey: process.env.AWS_S3_SECRET_ACCESS_KEY as string,
  awsS3BucketName: process.env.AWS_S3_BUCKET_NAME as string,
});
