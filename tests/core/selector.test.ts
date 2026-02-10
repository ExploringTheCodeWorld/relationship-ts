import { describe, it, expect, beforeEach } from 'vitest';
import { getSelectors, mergeSelector, expandSelector, selector2id } from '../../src/core/selector.js';
import { resetCaches } from '../setup.js';

// ============================================================================
// core/selector 测试
// ============================================================================

describe('getSelectors', () => {
  beforeEach(() => {
    resetCaches();
  });

  it('应将"爸爸"转换为关系链', () => {
    const result = getSelectors('爸爸');
    expect(result.some((r) => r.includes('f'))).toBe(true);
  });

  it('应将"妈妈"转换为关系链', () => {
    const result = getSelectors('妈妈');
    expect(result.some((r) => r.includes('m'))).toBe(true);
  });

  it('应将"爷爷"转换为关系链', () => {
    const result = getSelectors('爷爷');
    expect(result.some((r) => r.includes('f,f'))).toBe(true);
  });

  it('应将"奶奶"转换为关系链', () => {
    const result = getSelectors('奶奶');
    expect(result.some((r) => r.includes('f,m'))).toBe(true);
  });

  it('应处理"的"分隔的复合称谓', () => {
    const result = getSelectors('爸爸的妈妈');
    expect(result.length).toBeGreaterThan(0);
    expect(result.some((r) => r.includes('f,m'))).toBe(true);
  });

  it('应处理"之"替换为"的"', () => {
    const result = getSelectors('爸爸之妈妈');
    expect(result.some((r) => r.includes('f,m'))).toBe(true);
  });

  it('应处理"我的"前缀', () => {
    const result = getSelectors('我的爸爸');
    expect(result.some((r) => r.includes('f'))).toBe(true);
  });

  it('无法匹配时应返回空数组', () => {
    const result = getSelectors('完全不存在的称谓xyz');
    expect(result).toEqual([]);
  });

  it('应缓存结果', () => {
    const first = getSelectors('爸爸');
    const second = getSelectors('爸爸');
    expect(first).toEqual(second);
  });

  it('应将"哥哥"转换为关系链', () => {
    const result = getSelectors('哥哥');
    expect(result.length).toBeGreaterThan(0);
  });

  it('应将"姐姐"转换为关系链', () => {
    const result = getSelectors('姐姐');
    expect(result.length).toBeGreaterThan(0);
  });
});

describe('mergeSelector', () => {
  beforeEach(() => {
    resetCaches();
  });

  it('to 为空时应返回结果', () => {
    const result = mergeSelector({ from: 'f', to: '', sex: 1 });
    expect(result.length).toBeGreaterThan(0);
  });

  it('应合并 from 和 to 选择器', () => {
    const result = mergeSelector({ from: 'f', to: 'f', sex: 1 });
    expect(result.length).toBeGreaterThan(0);
  });

  it('性别冲突时应返回空数组', () => {
    const result = mergeSelector({ from: ',w', to: ',h', sex: -1 });
    expect(result).toEqual([]);
  });
});

describe('expandSelector', () => {
  it('应展开简单选择器', () => {
    const result = expandSelector(',f');
    expect(result.length).toBeGreaterThan(0);
  });

  it('应过滤同志关系', () => {
    const valid = expandSelector(',1,w');
    expect(valid.length).toBeGreaterThan(0);

    const invalid = expandSelector(',0,w');
    expect(invalid.length).toBe(0);
  });

  it('应处理复合选择器', () => {
    const result = expandSelector(',f,xb');
    expect(result.length).toBeGreaterThan(0);
  });
});

describe('selector2id', () => {
  beforeEach(() => {
    resetCaches();
  });

  it('应将选择器转换为 ID', () => {
    const result = selector2id(',f', 1);
    expect(result.length).toBeGreaterThan(0);
  });

  it('应自动添加前导逗号', () => {
    const result = selector2id('f', 1);
    expect(result.length).toBeGreaterThan(0);
  });

  it('男性不能有丈夫', () => {
    const result = selector2id(',h', 1);
    expect(result).toEqual([]);
  });

  it('女性不能有妻子', () => {
    const result = selector2id(',w', 0);
    expect(result).toEqual([]);
  });
});
