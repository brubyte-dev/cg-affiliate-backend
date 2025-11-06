export type Environment = 'production' | 'staging';

export interface Config {
  environment: Environment;
  cors: {
    origins: Array<string>;
  };
  app: {
    base_url: string;
    route_prefix: string;
    port: number;
  };
  database: {
    host: string;
    port: number;
    database: string;
    username: string;
    password: string;
  };
  auth: {
    secret: string;
    issuer: string;
    refreshSecret: string;
    accessTokenExpiresIn: number;
    refreshTokenExpiresIn: number;
  };
  gcp: {
    projectId: string;
    keyFile: string;
    storage: {
      bucketName: string;
      signedUrlExpiration: number; // in seconds
    };
  };
  resend: {
    fromEmail: string;
    apiKey: string;
  };
  frontend: {
    baseUrl: string;
  };
}

export default async (): Promise<Config> => ({
  environment: process.env.NODE_ENV as Environment,
  cors: {
    origins: [
      'http://localhost:3000',
      ...(process.env.NODE_ENV !== 'production'
        ? ['http://localhost:3000']
        : []),
    ],
  },
  app: {
    base_url: process.env.APP_BASE_URL,
    route_prefix: process.env.APP_ROUTE_PREFIX,
    port: parseInt(process.env.APP_PORT),
  },
  database: {
    host: process.env.DB_HOST,
    port: parseInt(process.env.DB_PORT) || 5432,
    database: process.env.DB_DATABASE,
    username: process.env.DB_USERNAME,
    password: process.env.DB_PASSWORD,
  },
  auth: {
    secret: process.env.AUTH_SECRET,
    issuer: process.env.AUTH_ISSUER,
    refreshSecret: process.env.AUTH_REFRESH_SECRET + '_refresh',
    accessTokenExpiresIn: parseInt(process.env.ACCESS_TOKEN_EXPIRES_IN) || 300, // 5 minutes
    refreshTokenExpiresIn:
      parseInt(process.env.REFRESH_TOKEN_EXPIRES_IN) || 604800, // 7 days
  },
  gcp: {
    projectId: process.env.GCP_PROJECT_ID,
    keyFile: process.env.GCP_KEY_FILE,
    storage: {
      bucketName: process.env.GCP_STORAGE_BUCKET_NAME,
      signedUrlExpiration:
        parseInt(process.env.GCP_SIGNED_URL_EXPIRATION) || 3600, // 1 hour
    },
  },
  resend: {
    fromEmail: process.env.RESEND_FROM_EMAIL,
    apiKey: process.env.RESEND_API_KEY,
  },
  frontend: {
    baseUrl: process.env.FRONTEND_URL,
  },
});
