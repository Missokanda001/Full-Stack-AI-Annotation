const nextJest = require("next/jest");

const createJestConfig = nextJest({
  dir: "./",
});

const customJestConfig = {
  testEnvironment: "node",

  setupFilesAfterEnv: ["<rootDir>/jest.setup.ts"],

  testMatch: [
    "<rootDir>/__tests__/**/*.test.ts",
    "<rootDir>/__tests__/**/*.test.tsx",
  ],

  testPathIgnorePatterns: [
    "/node_modules/",
    "/.next/",
    "/app_backup/",
  ],

  collectCoverageFrom: [
    "middleware/**/*.ts",
    "mongoose/**/*.ts",
    "graphql/resolvers.ts",
    "pages/**/*.{ts,tsx}",
    "!**/__mocks__/**",
    "!**/*.d.ts",
  ],

  coverageDirectory: "coverage",

  coverageReporters: [
    "text",
    "html",
    "lcov",
  ],

  clearMocks: true,

  restoreMocks: true,

  testTimeout: 60000,
};

module.exports = createJestConfig(customJestConfig);