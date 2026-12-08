

## Overview

This chapter introduces TypeScript, a strongly typed programming language built on JavaScript. It extends JavaScript by providing static typing, type inference, interfaces, custom types, and compile-time error checking.

The practical exercise focuses on extending an existing Node.js and Express.js application using TypeScript.

## Learning Objectives

- Understand TypeScript and its relationship with JavaScript.
- Learn primitive and advanced built-in types.
- Apply type annotations and type inference.
- Define function parameter and return types.
- Create custom types and interfaces.
- Configure TypeScript using `tsconfig.json`.
- Integrate TypeScript with Express.js.
- Compile TypeScript into JavaScript using the TypeScript compiler.



## 2. Technology Stack

| Technology | Purpose |
|---|---|
| Node.js | JavaScript runtime |
| Express.js | Web server framework |
| TypeScript | Static typing and compile-time checking |
| node-fetch | Fetching external API data |
| @types/express | Express.js type definitions |
| TypeScript Compiler (TSC) | Compiling TypeScript into JavaScript |

## 3. Type Annotations and Type Inference

TypeScript allows developers to specify the expected type of a variable.

Example:

```typescript
let weather: string = "sunny";
```

TypeScript can also infer the type automatically:

```typescript
let weather = "sunny";
```

The compiler recognizes that `weather` is a string.

## 4. Function Parameters and Return Types

Functions can specify both their input parameter types and return types.

Example:

```typescript
function getWeather(): string {
    const weather = "sunny";
    return weather;
}
```

An asynchronous function can return a Promise:

```typescript
const routeAPIWeather = async (): Promise<string> => {
    return "Weather information";
};
```

## 5. Custom Types and Interfaces

The project uses `custom.d.ts` to define reusable types and interfaces.

### responseItemType

```typescript
type responseItemType = {
    id: string;
    name: string;
};
```

### WeatherDetailType

```typescript
type WeatherDetailType = {
    zipcode: string;
    weather: string;
    temp?: number;
};
```

### WeatherQueryInterface

```typescript
interface WeatherQueryInterface {
    zipcode: string;
}
```

These definitions help maintain consistent data structures throughout the application.

## 6. TypeScript Configuration

The `tsconfig.json` file defines the compiler settings.

```json
{
  "compilerOptions": {
    "esModuleInterop": true,
    "module": "es6",
    "moduleResolution": "node",
    "target": "es6",
    "noImplicitAny": true
  }
}
```

Important settings:

- `esModuleInterop`: Supports interoperability between different module systems.
- `module`: Specifies the JavaScript module format.
- `moduleResolution`: Defines how modules are resolved.
- `target`: Specifies the JavaScript version generated.
- `noImplicitAny`: Requires explicit typing when TypeScript cannot infer a type.

## 7. Extending Express.js with TypeScript

The practical exercise converts the existing Express.js application into TypeScript.

The application includes three endpoints:

| Endpoint | Description |
|---|---|
| `/hello` | Returns a Hello World message. |
| `/api/names` | Retrieves user information from an external API. |
| `/api/weather/:zipcode` | Returns weather information for a supplied ZIP code. |

The application listens on port `3000`.




## 8. Practical Exercise Outcome

Successfully extended the existing Express.js server using TypeScript.

The implementation demonstrates:

- Custom type and interface definitions.
- Function parameter and return type annotations.
- Asynchronous API data retrieval.
- Typed Express.js request and response handling.
- Dynamic URL parameters.
- TypeScript compilation into JavaScript.

All three endpoints were successfully tested in the browser, and the TypeScript compiler check using `npx tsc --noEmit` completed without errors.

