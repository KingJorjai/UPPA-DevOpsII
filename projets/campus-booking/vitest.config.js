import {defineConfig} from 'vitest/config';
export default defineConfig({test:{include:['tests/{unit,integration,api}/**/*.test.js'],coverage:{provider:'v8',include:['src/{validators,service,repository,app}.js'],reporter:['text','html']}}});
