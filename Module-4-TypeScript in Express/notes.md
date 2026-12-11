CHALLENGE: Set up an Express+TypeScript environment

1. Initialise Node project with `npm init -y`
2. Install `express` as a dependency
3. Install `typescript` and `@types/express` as dev dependencies
4. Create and set up tsconfig.json
   a. Install and extend `@tsconfig/node20`
   b. Add compiler options: `rootDir` and `outDir`

5. npm init -y
6. npm i express
7. npm i -D typescript
8. npm i -D @types/express
9. touch tsconfig.json
10. npm i -D @tsconfig/node24 (24 can be replaced with your node version)
11. {
    "extends": "@tsconfig/node24/tsconfig.json",
    "compilerOptions": {
    "rootDir": "src",
    "outDir": "dist"
    }
    }

# Compile TS files:

npx tsc

# Compile

npx tsc - build
node dist/index.js - start


# cors
npm i cors
npm i -D @types/cors