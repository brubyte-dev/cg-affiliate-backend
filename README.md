<p align="center">
  <a href="https://www.crossguardfx.com/" target="blank">
    <img src="./logo.png" width="100" alt="CrossGuard Logo" />
  </a>
</p>

<h1 align="center">CrossGuard Affiliate APIs</h1>

<p align="center">Affiliate Apis for signup & join campaigns.</p>
<p align="center">Based on the <a href="https://nestjs.com/" target="_blank">Nest.js</a> framework for building efficient and scalable server-side applications.</p>

<p align="center">
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/v/@nestjs/core.svg" alt="NPM Version" /></a>
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/l/@nestjs/core.svg" alt="Package License" /></a>
<a href="https://circleci.com/gh/nestjs/nest" target="_blank"><img src="https://img.shields.io/circleci/build/github/nestjs/nest/master" alt="CircleCI" /></a>
<a href="https://coveralls.io/github/nestjs/nest?branch=master" target="_blank"><img src="https://coveralls.io/repos/github/nestjs/nest/badge.svg?branch=master#9" alt="Coverage" /></a>
</p>

## Installation

```bash
$ npm install
```

## Running the app

```bash
# development
$ docker compose up

# production mode
$ npm run start:prod
```

## Test

```bash
# unit tests
$ npm run test

# e2e tests
$ npm run test:e2e

# test coverage
$ npm run test:cov
```

## Making Changes

This repository uses `commitlint` to enforce conventional commits. Add your changes as normal, and instead of `git commit` type `commit` to start the commit wizard.

```
git add src
commit
```

## Authentication

By default, all endpoints require authentication to be provided in the `Authorization` header.

#### Generating the Key Pair

```
ssh-keygen -t rsa -b 4096 -m PEM -f private.key
openssl rsa -in private.key -pubout -outform PEM -out public.key
```

Store the `private.key` file in a secure place. Store the contents of the `public.key` as a base64 encoded string in the `PUBLIC_KEY` environment variable.

#### Generating a JWT

Using the `private.key` the consumer of the API should generate a JWT and provide it in the `Authorization` header of the request. The JWT must include the `iat` timestamp, the `aud` that matches the `APP_URL` environment variable, and optionally one or more `scopes` as a space-separated list. By default, the JWT will be valid for 5 minutes.

```
{
  "iat": 1700490066,
  "aud": "example.demo.com",
  "scopes": "scope1 scope2"
}
```

#### Making a request

Include the JWT in the `Authorization` header of the request.

```
curl -X GET http://example.api:3000/v1/example -H "Authorization: Bearer [JWT]"
```

#### Using Scopes

To require the presence of a given scope in the JWT, decorate the endpoint:

```
@Get()
@Scopes(['example.read'])
async def readExamples(...) {
  ...
}
```

#### Public Endpoints

To make an endpoint public, ie. a valid JWT is not required, decorate the endpoint:

```
@Get()
@Public()
async def readExamples(...) {
  ...
}
```

## License

Nest is [MIT licensed](LICENSE).
