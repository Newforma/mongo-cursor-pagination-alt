## 0.5.0
-   Updated mongodb peer dependency to 7.x (dev dependency to 7.9.1)
-   Removed direct `bson` dependency; `ObjectId`/`EJSON` now come from the mongodb driver
-   Requires Node.js >= 20.19.0 (mongodb 7 requirement)
-   Updated dev tooling: Jest 30, ts-jest 29, TypeScript 5.9
-   Fixed `buildQueryFromCursor` ignoring string sort directions (`"desc"`/`"descending"`) when paginating forwards

## 0.4.2
-   Exported types

## 0.4.1
-   Updated bson dependency

## 0.4.0
-   Updated mongodb dependency

## 0.3.1
-   Fixing dependency vulnerabilities
-   Updated package.json & package-lock.json 

## 0.3.0 
- update `@types/mongodb` version to 3.6.8

## 0.2.0

- migrated library to the private GitHub NPM Registry;
- applyed prettier;
- moved tests to the test folder;

## 0.1.0

The original forked version
