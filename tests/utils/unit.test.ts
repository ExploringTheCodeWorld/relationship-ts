import { describe, it, expect } from 'vitest';
import { zh2number, number2zh } from '../../src/utils/unit.js';

// ============================================================================
// zh2number 测试
// ============================================================================

describe('zh2number', () => {
  it('应该转换基本中文数字', () => {
    expect(zh2number('一')).toBe(1);
    expect(zh2number('二')).toBe(2);
    expect(zh2number('三')).toBe(3);
    expect(zh2number('九')).toBe(9);
  });

  it('应该转换十位数', () => {
    expect(zh2number('十')).toBe(10);
    expect(zh2number('十一')).toBe(11);
    expect(zh2number('二十')).toBe(20);
    expect(zh2number('二十五')).toBe(25);
  });

  it('应该处理特殊映射', () => {
    expect(zh2number('大')).toBe(1);
    expect(zh2number('小')).toBe(99);
  });

  it('应该转换完整的十位数', () => {
    expect(zh2number('三十')).toBe(30);
    expect(zh2number('四十二')).toBe(42);
    expect(zh2number('十五')).toBe(15);
  });
});

// ============================================================================
// number2zh 测试
// ============================================================================

describe('number2zh', () => {
  it('应该转换基本数字', () => {
    expect(number2zh(2)).toBe('二');
    expect(number2zh(3)).toBe('三');
    expect(number2zh(9)).toBe('九');
  });

  it('应该转换十位数', () => {
    expect(number2zh(10)).toBe('十');
    expect(number2zh(11)).toBe('十一');
    expect(number2zh(20)).toBe('二十');
    expect(number2zh(25)).toBe('二十五');
  });

  it('应该处理特殊映射', () => {
    expect(number2zh(1)).toBe('大');
    expect(number2zh(99)).toBe('小');
  });

  it('zh2number 和 number2zh 应该互逆', () => {
    // 排除特殊映射 1 和 99
    const testNumbers = [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 15, 20, 25, 30];
    for (const num of testNumbers) {
      expect(zh2number(number2zh(num))).toBe(num);
    }
  });
});
