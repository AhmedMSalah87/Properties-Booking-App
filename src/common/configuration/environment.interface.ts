import { StringValue } from 'ms';

export interface Environmentariables {
  port: number;
  dbName: string;
  dbPassword: string;
  dbHost: string;
  dbPort: number;
  dbUserName: string;
  jwtSecretKey: string;
  jwtAccessExpiresIn: StringValue;
  jwtRefreshExpiresIn: string;
  awsS3Region: string;
  awsS3AccessKeyId: string;
  awsS3SecretAcessKey: string;
  awsS3BucketName: string;
}
