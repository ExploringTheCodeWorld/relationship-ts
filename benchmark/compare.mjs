
import { performance } from 'perf_hooks';
import relationshipTS from '../dist/relationship.min.mjs';

console.log('--- 🔥 终极性能压力测试 ---');

const relations = ['爸爸', '妈妈', '哥哥', '弟弟', '姐姐', '妹妹', '老公', '老婆', '儿子', '女儿', '爷爷', '奶奶', '外公', '外婆'];

// 生成随机查询数据
function generateQueries(count) {
    const queries = [];
    console.log(`正在生成 ${count} 条随机复杂查询...`);
    for (let i = 0; i < count; i++) {
        let q = '';
        // 深度 2-5 层，模拟较复杂的亲戚关系
        const depth = 2 + Math.floor(Math.random() * 4);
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

console.log(`\n准备就绪，开始测试 ${TEST_COUNT} 次查询...\n`);

function runTest(name, data) {
    const start = performance.now();
    for (let q of data) {
        relationshipTS({ text: q });
    }
    const end = performance.now();
    return end - start;
}

// 1. 冷启动测试 (模拟无缓存)
// 为了模拟冷启动，我们需要确保每次查询的 key 都是新的，
// 由于生成了 10000 个随机查询，其中绝大部分在 LRU 容量(500)之外，
// 所以这轮测试基本上能模拟冷启动（不断驱逐缓存或未命中）
const timeCold = runTest('🥶 冷启动 (Cache Miss/Evict)', queries);

console.log(`🥶 冷启动 / Cache Miss:    ${(timeCold).toFixed(2)} ms`);
console.log(`   QPS (每秒处理):        ${(TEST_COUNT / (timeCold / 1000)).toFixed(0)} req/s`);
console.log(`   平均耗时:              ${(timeCold / TEST_COUNT).toFixed(4)} ms`);

// 2. 热启动测试 (Cache Hit)
// 再次运行相同的查询。
// 注意： LRU 缓存默认容量是 500 (selector) + 500 (id)
// 如果用 10000 个查询去跑，最早的缓存已经被挤出去了！
// 所以简单的重跑一遍对于大容量数据来说，并不全是 Cache Hit！

// 为了测试纯 Cache Hit 的性能，需要取其中一部分（比如前 500 个）反复跑
// 或者只测试 LRU 容量内的性能提升

const CACHE_SIZE = 500;
const hotQueries = queries.slice(0, CACHE_SIZE);

// 预热缓存
for (let q of hotQueries) relationshipTS({ text: q });

console.log(`\n--- 测试 LRU 缓存命中性能 (Top ${CACHE_SIZE}) ---`);

const timeHot = runTest('🔥 热启动 (Cache Hit)', hotQueries);
// 修正：这里 runTest 跑了 hotQueries.length 次
// 我们需要把结果换算成同样的量级或者只看平均值

console.log(`🔥 热启动 / Cache Hit:     ${(timeHot).toFixed(2)} ms (共 ${CACHE_SIZE} 次)`);
console.log(`   QPS (每秒处理):        ${(CACHE_SIZE / (timeHot / 1000)).toFixed(0)} req/s`);
console.log(`   平均耗时:              ${(timeHot / CACHE_SIZE).toFixed(4)} ms`);

// 3. 统计提升
const avgCold = timeCold / TEST_COUNT;
const avgHot = timeHot / CACHE_SIZE;
const ratio = avgCold / avgHot;

console.log(`\n🚀 缓存命中性能提升: ${ratio.toFixed(2)} 倍`);
