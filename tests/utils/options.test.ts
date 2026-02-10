import { describe, it, expect } from 'vitest';
import { getOptions } from '../../src/utils/options.js';

// ============================================================================
// getOptions 表达式解析测试
// ============================================================================

describe('getOptions', () => {
  describe('称呼类表达式', () => {
    it('应该解析"X称呼Y什么"格式', () => {
      const result = getOptions('我应该称呼爸爸的妈妈什么？');
      expect(result.text).toBe('爸爸的妈妈');
      expect(result.target).toBe('我');
    });

    it('应该解析"X叫Y什么"格式', () => {
      const result = getOptions('我得叫爸爸的妈妈什么？');
      expect(result.text).toBe('爸爸的妈妈');
      expect(result.target).toBe('我');
    });

    it('应该解析"X喊Y啥"格式', () => {
      const result = getOptions('我应该喊爸爸的妈妈啥？');
      expect(result.text).toBe('爸爸的妈妈');
      expect(result.target).toBe('我');
    });
  });

  describe('如何称呼类表达式', () => {
    it('应该解析"X如何称呼Y"格式', () => {
      const result = getOptions('我应该如何称呼爸爸的妈妈？');
      expect(result.text).toBe('爸爸的妈妈');
      expect(result.target).toBe('我');
    });

    it('应该解析"X怎么叫Y"格式', () => {
      const result = getOptions('我怎么叫爸爸的妈妈？');
      expect(result.text).toBe('爸爸的妈妈');
      expect(result.target).toBe('我');
    });
  });

  describe('X是Y的谁', () => {
    it('应该解析"X是Y的谁"格式', () => {
      const result = getOptions('爸爸是妈妈的谁？');
      expect(result.text).toBe('爸爸');
      expect(result.target).toBe('妈妈');
      expect(result.type).toBe('chain');
    });

    it('含"的"时 type 应为 default', () => {
      const result = getOptions('爸爸的爸爸是妈妈的什么人？');
      expect(result.text).toBe('爸爸的爸爸');
      expect(result.target).toBe('妈妈');
      expect(result.type).toBe('default');
    });
  });

  describe('管X叫什么', () => {
    it('应该解析"X管Y叫什么"格式', () => {
      const result = getOptions('我管爸爸的妈妈叫什么？');
      expect(result.text).toBe('爸爸的妈妈');
      expect(result.target).toBe('我');
    });
  });

  describe('关系类表达式', () => {
    it('应该解析"X和Y是什么关系"格式', () => {
      const result = getOptions('爸爸和妈妈是什么关系？');
      expect(result.text).toBe('爸爸');
      expect(result.target).toBe('妈妈');
      expect(result.type).toBe('pair');
    });

    it('应该解析"X与Y之间是什么关系"格式', () => {
      const result = getOptions('爸爸与妈妈之间是什么关系？');
      expect(result.text).toBe('爸爸');
      expect(result.target).toBe('妈妈');
      expect(result.type).toBe('pair');
    });
  });

  describe('对于类表达式', () => {
    it('应该解析"X对于Y是什么关系"格式', () => {
      const result = getOptions('爸爸对于妈妈是什么关系？');
      expect(result.text).toBe('爸爸');
      expect(result.target).toBe('妈妈');
      expect(result.type).toBe('chain');
    });
  });

  describe('X是什么意思', () => {
    it('应该解析"X是什么意思"格式', () => {
      const result = getOptions('舅妈是什么意思？');
      expect(result.text).toBe('舅妈');
      expect(result.type).toBe('chain');
    });

    it('应该解析"X是什么关系"格式', () => {
      const result = getOptions('表哥是什么关系？');
      expect(result.text).toBe('表哥');
      expect(result.type).toBe('chain');
    });
  });

  describe('简短称呼表达式', () => {
    it('应该解析"X称呼什么"格式', () => {
      const result = getOptions('爸爸的妈妈称呼什么？');
      expect(result.text).toBe('爸爸的妈妈');
    });

    it('应该解析"X怎么称呼"格式', () => {
      const result = getOptions('爸爸的妈妈怎么称呼');
      expect(result.text).toBe('爸爸的妈妈');
    });
  });

  describe('X是谁', () => {
    it('应该解析"X是谁"格式', () => {
      const result = getOptions('舅妈是谁？');
      expect(result.text).toBe('舅妈');
      expect(result.type).toBe('chain');
    });

    it('含"的"时 type 应为 default', () => {
      const result = getOptions('爸爸的妈妈是谁？');
      expect(result.text).toBe('爸爸的妈妈');
      expect(result.type).toBe('default');
    });
  });

  describe('无匹配', () => {
    it('不匹配任何规则时应返回空对象', () => {
      const result = getOptions('随便说点什么');
      expect(result).toEqual({});
    });
  });
});
