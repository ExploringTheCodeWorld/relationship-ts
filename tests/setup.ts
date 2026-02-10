import { getMode } from '../src/core/mode.js';
import { cache } from '../src/core/cache.js';
import { setModeData } from '../src/core/id.js';
import { queryCache } from '../src/core/lru.js';

/**
 * 初始化测试环境
 * 镜像 src/index.ts 的默认初始化逻辑
 */
export function initializeTestEnvironment(): void {
  const defaultModeData = getMode();
  setModeData(defaultModeData);
  cache.initialize(defaultModeData);
}

/**
 * 重置所有缓存
 */
export function resetCaches(): void {
  queryCache.clear();
}

// 全局初始化：确保所有测试文件都能使用已初始化的环境
initializeTestEnvironment();
