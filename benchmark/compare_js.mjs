
import { performance } from 'perf_hooks';
import relationshipJS from '../../dist/relationship.min.mjs';

console.log('--- 🔥 原始 JS 版本性能测试 (Lite) ---');

const relations = ['爸爸', '妈妈', '哥哥', '弟弟', '姐姐', '妹妹', '老公', '老婆', '儿子', '女儿', '爷爷', '奶奶', '外公', '外婆'];

function generateQueries(count) {
    const queries = [];
    for (let i = 0; i < count; i++) {
        let q = '';
        const depth = 2 + Math.floor(Math.random() * 4); // 2-5层
        for (let j = 0; j < depth; j++) {
            q += relations[Math.floor(Math.random() * relations.length)];
            if (j < depth - 1) q += '的';
        }
        queries.push(q);
    }
    return queries;
}

const TEST_COUNT = 10000;
const queries = generateQueries(TEST_COUNT);
console.log(`准备就绪，开始测试 ${TEST_COUNT} 次查询...`);

function runTest(name, data) {
    const start = performance.now();
    for (let q of data) {
        relationshipJS({ text: q });
    }
    const end = performance.now();
    return end - start;
}

const timeCold = runTest('🥶 冷启动', queries);

console.log(`🥶 JS 版本耗时:           ${(timeCold).toFixed(2)} ms`);
console.log(`   QPS (每秒处理):        ${(TEST_COUNT / (timeCold / 1000)).toFixed(0)} req/s`);
console.log(`   平均耗时:              ${(timeCold / TEST_COUNT).toFixed(4)} ms`);
