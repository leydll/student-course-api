import js from '@eslint/js'

export default [
    js.configs.recommended,

    {
        files: ['src/**/*.js', 'swaggerDef.js', 'jest.config.js'],
        languageOptions: {
            ecmaVersion: 2022,
            sourceType: 'commonjs',
            globals: {
                process: 'readonly',
                module: 'readonly',
                require: 'readonly',
                console: 'readonly',
                exports: 'readonly',
            },
        },
        rules: {
            'no-unused-vars': 'warn',
            'no-console': 'off',
        },
    },

    {
        files: ['tests/**/*.js'],
        languageOptions: {
            ecmaVersion: 2022,
            globals: {
                require: 'readonly',
                test: 'readonly',
                expect: 'readonly',
                describe: 'readonly',
                beforeEach: 'readonly',
            },
        },
        rules: {
            'no-undef': 'off',
        },
    },
]
