import { describe, it, expect, beforeEach } from 'vitest';
import { cache } from '../../src/core/cache.js';
import { getMode } from '../../src/core/mode.js';

// ============================================================================
// OptimizedCache 测试
// ============================================================================

describe('OptimizedCache', () => {
  beforeEach(() => {
    // 每次测试前用默认模式数据重新初始化
    const modeData = getMode();
    cache.initialize(modeData);
  });

  describe('initialize', () => {
    it('初始化后 size 应大于 0', () => {
      expect(cache.size).toBeGreaterThan(0);
    });

    it('重复初始化应重置数据', () => {
      const sizeBefore = cache.size;
      cache.initialize(getMode());
      expect(cache.size).toBe(sizeBefore);
    });
  });

  describe('getTitleToChain', () => {
    it('应该返回已知称谓的关系链', () => {
      const chains = cache.getTitleToChain('爸爸');
      expect(chains).toBeDefined();
      expect(chains!.length).toBeGreaterThan(0);
      expect(chains).toContain('f');
    });

    it('应该返回已知称谓"妈妈"的关系链', () => {
      const chains = cache.getTitleToChain('妈妈');
      expect(chains).toBeDefined();
      expect(chains).toContain('m');
    });

    it('不存在的称谓应返回 undefined', () => {
      expect(cache.getTitleToChain('不存在的称谓xyz')).toBeUndefined();
    });
  });

  describe('getChainToTitle', () => {
    it('应该返回关系链对应的称谓', () => {
      const titles = cache.getChainToTitle('f');
      expect(titles).toBeDefined();
      expect(titles!.length).toBeGreaterThan(0);
    });

    it('不存在的关系链应返回 undefined', () => {
      expect(cache.getChainToTitle('zzz')).toBeUndefined();
    });
  });

  describe('hasTitle', () => {
    it('已知称谓应返回 true', () => {
      expect(cache.hasTitle('爸爸')).toBe(true);
      expect(cache.hasTitle('妈妈')).toBe(true);
    });

    it('未知称谓应返回 false', () => {
      expect(cache.hasTitle('不存在的称谓xyz')).toBe(false);
    });
  });

  describe('getAllTitles', () => {
    it('应该返回非空数组', () => {
      const titles = cache.getAllTitles();
      expect(titles.length).toBeGreaterThan(0);
    });

    it('应该包含常见称谓', () => {
      const titles = cache.getAllTitles();
      expect(titles).toContain('爸爸');
      expect(titles).toContain('妈妈');
    });
  });
});
