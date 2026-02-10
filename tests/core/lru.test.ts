import { describe, it, expect, beforeEach } from 'vitest';
import { LRUCache, QueryCache } from '../../src/core/lru.js';

// ============================================================================
// LRUCache 测试
// ============================================================================

describe('LRUCache', () => {
  let cache: LRUCache<string, number>;

  beforeEach(() => {
    cache = new LRUCache<string, number>(3);
  });

  it('应该正确存储和获取值', () => {
    cache.set('a', 1);
    expect(cache.get('a')).toBe(1);
  });

  it('获取不存在的键应返回 undefined', () => {
    expect(cache.get('nonexistent')).toBeUndefined();
  });

  it('应该正确报告 has', () => {
    cache.set('a', 1);
    expect(cache.has('a')).toBe(true);
    expect(cache.has('b')).toBe(false);
  });

  it('应该正确报告 size', () => {
    expect(cache.size).toBe(0);
    cache.set('a', 1);
    expect(cache.size).toBe(1);
    cache.set('b', 2);
    expect(cache.size).toBe(2);
  });

  it('超出容量时应淘汰最久未使用的项', () => {
    cache.set('a', 1);
    cache.set('b', 2);
    cache.set('c', 3);
    // 容量为3，再加一个应淘汰 'a'
    cache.set('d', 4);
    expect(cache.get('a')).toBeUndefined();
    expect(cache.get('b')).toBe(2);
    expect(cache.get('d')).toBe(4);
    expect(cache.size).toBe(3);
  });

  it('访问后应更新使用顺序，避免被淘汰', () => {
    cache.set('a', 1);
    cache.set('b', 2);
    cache.set('c', 3);
    // 访问 'a'，使其变为最近使用
    cache.get('a');
    // 添加新项，应淘汰 'b'（最久未使用）
    cache.set('d', 4);
    expect(cache.get('a')).toBe(1);
    expect(cache.get('b')).toBeUndefined();
  });

  it('更新已有键应更新值和使用顺序', () => {
    cache.set('a', 1);
    cache.set('b', 2);
    cache.set('c', 3);
    // 更新 'a'
    cache.set('a', 10);
    expect(cache.get('a')).toBe(10);
    // 添加新项，应淘汰 'b'
    cache.set('d', 4);
    expect(cache.get('b')).toBeUndefined();
    expect(cache.get('a')).toBe(10);
  });

  it('clear 应清空所有数据', () => {
    cache.set('a', 1);
    cache.set('b', 2);
    cache.clear();
    expect(cache.size).toBe(0);
    expect(cache.get('a')).toBeUndefined();
  });

  it('容量为1时应正确工作', () => {
    const tiny = new LRUCache<string, number>(1);
    tiny.set('a', 1);
    expect(tiny.get('a')).toBe(1);
    tiny.set('b', 2);
    expect(tiny.get('a')).toBeUndefined();
    expect(tiny.get('b')).toBe(2);
  });
});

// ============================================================================
// QueryCache 测试
// ============================================================================

describe('QueryCache', () => {
  let qc: QueryCache;

  beforeEach(() => {
    qc = new QueryCache(3, 3, 3);
  });

  describe('selector 缓存', () => {
    it('应该正确存取 selector', () => {
      qc.setSelector('爸爸', ['f']);
      expect(qc.getSelector('爸爸')).toEqual(['f']);
    });

    it('未命中时返回 undefined', () => {
      expect(qc.getSelector('不存在')).toBeUndefined();
    });
  });

  describe('id 缓存', () => {
    it('应该正确存取 id', () => {
      qc.setId('f,m', ['奶奶']);
      expect(qc.getId('f,m')).toEqual(['奶奶']);
    });

    it('未命中时返回 undefined', () => {expect(qc.getId('不存在')).toBeUndefined();
    });
  });

  describe('chain 缓存', () => {
    it('应该正确存取 chain', () => {
      qc.setChain('f:1', '父亲');
      expect(qc.getChain('f:1')).toBe('父亲');
    });

    it('未命中时返回 undefined', () => {
      expect(qc.getChain('不存在')).toBeUndefined();
    });
  });

  describe('clear', () => {
    it('应该清空所有三级缓存', () => {
      qc.setSelector('爸爸', ['f']);
      qc.setId('f,m', ['奶奶']);
      qc.setChain('f:1', '父亲');

      qc.clear();

      expect(qc.getSelector('爸爸')).toBeUndefined();
      expect(qc.getId('f,m')).toBeUndefined();
      expect(qc.getChain('f:1')).toBeUndefined();
    });
  });

  describe('默认容量', () => {
    it('使用默认容量创建不应报错', () => {
      const defaultQc = new QueryCache();
      defaultQc.setSelector('test', ['value']);
      expect(defaultQc.getSelector('test')).toEqual(['value']);
    });
  });
});
