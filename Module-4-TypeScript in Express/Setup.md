CHALLENGE: Set up an Express+TypeScript environment
1. Initialise Node project with `npm init -y`
2. Install `express` as a dependency
3. Install `typescript` and `@types/express` as dev dependencies
4. Create and set up tsconfig.json
   a. Install and extend `@tsconfig/node20`
   b. Add compiler options: `rootDir` and `outDir`

1. npm init -y
2. npm i express
3. npm i -D typescript
4. npm i -D @types/express
5. touch tsconfig.json
6. npm i -D @tsconfig/node24 (24 can be replaced with your node version)
7. {
    "extends": "@tsconfig/node24/tsconfig.json",
    "compilerOptions": {
        "rootDir": "src",
        "outDir": "dist"
    }
}





# Compile TS files:
npx tsc