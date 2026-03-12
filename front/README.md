# Yoga

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 19.2.16.

## Start the project

Git clone:

> git clone https://github.com/OpenClassrooms-Student-Center/P5-Full-Stack-testing

Go inside folder:

> cd yoga

Install dependencies:

> npm install

Launch Front-end:

> npm run start;

### Test

#### E2E

Launching e2e test:

> npm run e2e

Generate coverage report (you should launch e2e test before):

> npm run e2e:coverage

Report is available here:

> front/coverage/lcov-report/index.html

#### Unitary test

Launching test:

> npm run test

for following change:

> npm run test:watch

### structure

```sh
src
│   ├── app
│   │   ├── app.component.html
│   │   ├── app.component.scss
│   │   ├── app.component.spec.ts
│   │   ├── app.component.ts
│   │   ├── app.config.ts
│   │   ├── app.routes.ts
│   │   ├── components
│   │   │   └── me
│   │   │       ├── me.component.html
│   │   │       ├── me.component.scss
│   │   │       ├── me.component.spec.ts
│   │   │       └── me.component.ts
│   │   ├── core
│   │   │   ├── models
│   │   │   │   ├── loginRequest.interface.ts
│   │   │   │   ├── registerRequest.interface.ts
│   │   │   │   ├── sessionInformation.interface.ts
│   │   │   │   ├── session.interface.ts
│   │   │   │   ├── teacher.interface.ts
│   │   │   │   └── user.interface.ts
│   │   │   └── service
│   │   │       ├── auth.service.spec.ts
│   │   │       ├── auth.service.ts
│   │   │       ├── session-api.service.spec.ts
│   │   │       ├── session-api.service.ts
│   │   │       ├── session.service.spec.ts
│   │   │       ├── session.service.ts
│   │   │       ├── teacher.service.spec.ts
│   │   │       ├── teacher.service.ts
│   │   │       ├── user.service.spec.ts
│   │   │       └── user.service.ts
│   │   ├── guards
│   │   │   ├── auth.guard.spec.ts
│   │   │   ├── auth.guard.ts
│   │   │   ├── unauth.guard.spec.ts
│   │   │   └── unauth.guard.ts
│   │   ├── interceptors
│   │   │   ├── jwt.interceptor.spec.ts
│   │   │   └── jwt.interceptor.ts
│   │   ├── pages
│   │   │   ├── login
│   │   │   │   ├── login.component.html
│   │   │   │   ├── login.component.scss
│   │   │   │   ├── login.component.spec.ts
│   │   │   │   └── login.component.ts
│   │   │   ├── not-found
│   │   │   │   ├── not-found.component.html
│   │   │   │   ├── not-found.component.scss
│   │   │   │   ├── not-found.component.spec.ts
│   │   │   │   └── not-found.component.ts
│   │   │   ├── register
│   │   │   │   ├── register.component.html
│   │   │   │   ├── register.component.scss
│   │   │   │   ├── register.component.spec.ts
│   │   │   │   └── register.component.ts
│   │   │   └── sessions
│   │   │       └── components
│   │   │           ├── detail
│   │   │           │   ├── detail.component.html
│   │   │           │   ├── detail.component.scss
│   │   │           │   ├── detail.component.spec.ts
│   │   │           │   └── detail.component.ts
│   │   │           ├── form
│   │   │           │   ├── form.component.html
│   │   │           │   ├── form.component.scss
│   │   │           │   ├── form.component.spec.ts
│   │   │           │   └── form.component.ts
│   │   │           └── list
│   │   │               ├── list.component.html
│   │   │               ├── list.component.scss
│   │   │               ├── list.component.spec.ts
│   │   │               └── list.component.ts
│   │   └── shared
│   │       └── material.module.ts
│   ├── assets
│   │   └── sessions.png
│   ├── environments
│   │   ├── environment.prod.ts
│   │   └── environment.ts
│   ├── favicon.ico
│   ├── index.html
│   ├── main.ts
│   ├── polyfills.ts
│   └── styles.scss
├── test-config.helper.ts
├── tsconfig.app.json
├── tsconfig.json
└── tsconfig.spec.json
```
