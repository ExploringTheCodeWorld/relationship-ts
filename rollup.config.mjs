import resolve from '@rollup/plugin-node-resolve';
import terser from '@rollup/plugin-terser';
import typescript from '@rollup/plugin-typescript';
import dts from 'rollup-plugin-dts';
import { readFileSync } from 'fs';

// 读取package.json
const pkg = JSON.parse(readFileSync('./package.json', 'utf-8'));

// 版权信息
const now = new Date();
const date = new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().substr(0, 10);
const banner = `/*!
 * relationship.js 
 * Chinese kinship relationship calculator
 * https://github.com/mumuy/relationship
 *
 * Based on mumuy/relationship (https://github.com/mumuy/relationship)
 * Copyright (c) 2016-present mumuy
 * Released under the MIT License
 *
 * TypeScript Port by ${pkg.author}
 * Repository: ${pkg.repository?.url || pkg.repository}
 * Version: ${pkg.version}
 * Created on: ${date}
 */`;

// 通用插件
const commonPlugins = [
    resolve(),
    typescript({
        tsconfig: './tsconfig.json',
        declaration: false,
        declarationDir: undefined,
    }),
    terser(),
];

export default [
    // 主库构建 - ESM + UMD
    {
        input: './src/index.ts',
        output: [
            {
                file: './dist/relationship.min.mjs',
                format: 'es',
                banner,
                sourcemap: true,
            },
            {
                file: './dist/relationship.min.js',
                format: 'umd',
                name: 'relationship',
                banner,
                sourcemap: true,
            },
        ],
        plugins: commonPlugins,
        watch: {
            exclude: 'node_modules/**',
        },
    },
    // 方言模式 - 浏览器版本
    {
        input: './src/mode-browser.ts',
        output: [
            {
                file: './dist/relationship-mode.min.mjs',
                format: 'es',
            },
            {
                file: './dist/relationship-mode.min.js',
                format: 'umd',
                name: 'relationshipMode',
            },
        ],
        plugins: commonPlugins,
        watch: {
            exclude: 'node_modules/**',
        },
    },
    // 广东方言数据
    {
        input: './src/locale/guangdong.ts',
        output: [
            {
                file: './dist/locale/guangdong.min.mjs',
                format: 'es',
            },
            {
                file: './dist/locale/guangdong.min.js',
                format: 'umd',
                name: 'relationshipLocaleGuangdong',
            },
        ],
        plugins: commonPlugins,
    },
    // 北方方言数据
    {
        input: './src/locale/north.ts',
        output: [
            {
                file: './dist/locale/north.min.mjs',
                format: 'es',
            },
            {
                file: './dist/locale/north.min.js',
                format: 'umd',
                name: 'relationshipLocaleNorth',
            },
        ],
        plugins: commonPlugins,
    },
    // 类型声明文件
    {
        input: './src/index.ts',
        output: {
            file: './dist/index.d.ts',
            format: 'es',
        },
        plugins: [dts()],
    },
];
