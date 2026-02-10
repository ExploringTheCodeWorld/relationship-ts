import { describe, it, expect } from 'vitest';
import { mainData } from '../../src/data/main.js';
import { inputData } from '../../src/data/input.js';
import { sortData } from '../../src/data/sort.js';
import { pairData } from '../../src/data/pair.js';
import { multipleData } from '../../src/data/multiple.js';
import { branchData } from '../../src/data/branch.js';

// ============================================================================
// 数据格式完整性校验
// ============================================================================

describe('数据完整性', () => {
  describe('mainData', () => {
    it('不应为空', () => {
      expect(Object.keys(mainData).length).toBeGreaterThan(0);
    });

    it('所有值应为非空字符串数组', () => {
      for (const [key, value] of Object.entries(mainData)) {
        expect(Array.isArray(value), `键 "${key}" 的值应为数组`).toBe(true);
        expect(value.length, `键 "${key}" 的值不应为空数组`).toBeGreaterThan(0);
        for (const item of value) {
          expect(typeof item, `键 "${key}" 中的值应为字符串`).toBe('string');
          expect(item.length, `键 "${key}" 中不应有空字符串`).toBeGreaterThan(0);
        }
      }
    });

    it('关系链键应只包含合法字符', () => {
      // 允许可选的性别前缀 0, 或 1,
      const validPattern = /^([01],)?([fmhwsd]|[olx][bs])(&[ol\d]+)?(,([fmhwsd]|[olx][bs])(&[ol\d]+)?)*$/;
      for (const key of Object.keys(mainData)) {
        if (key === '') continue; // 空键代表"自己"
        expect(
          validPattern.test(key),
          `关系链 "${key}" 格式不合法`
        ).toBe(true);
      }
    });
  });

  describe('inputData', () => {
    it('不应为空', () => {
      expect(Object.keys(inputData).length).toBeGreaterThan(0);
    });

    it('所有值应为非空字符串数组', () => {
      for (const [key, value] of Object.entries(inputData)) {
        expect(Array.isArray(value), `键 "${key}" 的值应为数组`).toBe(true);
        expect(value.length, `键 "${key}" 的值不应为空数组`).toBeGreaterThan(0);
      }
    });
  });

  describe('sortData', () => {
    it('不应为空', () => {
      expect(Object.keys(sortData).length).toBeGreaterThan(0);
    });

    it('所有值应包含"几"字占位符', () => {
      for (const [key, value] of Object.entries(sortData)) {
        const hasPlaceholder = value.some((v) => v.includes('几'));
        expect(hasPlaceholder, `键 "${key}" 的值应包含"几"字占位符`).toBe(true);
      }
    });
  });

  describe('pairData', () => {
    it('不应为空', () => {
      expect(Object.keys(pairData).length).toBeGreaterThan(0);
    });

    it('所有键应包含 # 分隔符', () => {
      for (const key of Object.keys(pairData)) {
        expect(key.includes('#'), `合称键 "${key}" 应包含 # 分隔符`).toBe(true);
      }
    });

    it('所有值应为非空字符串数组', () => {
      for (const [key, value] of Object.entries(pairData)) {
        expect(Array.isArray(value), `键 "${key}" 的值应为数组`).toBe(true);
        expect(value.length, `键 "${key}" 的值不应为空数组`).toBeGreaterThan(0);
      }
    });
  });

  describe('multipleData', () => {
    it('不应为空', () => {
      expect(Object.keys(multipleData).length).toBeGreaterThan(0);
    });

    it('所有值应为非空字符串数组', () => {
      for (const [key, value] of Object.entries(multipleData)) {
        expect(Array.isArray(value), `键 "${key}" 的值应为数组`).toBe(true);
        expect(value.length, `键 "${key}" 的值不应为空数组`).toBeGreaterThan(0);
      }
    });
  });

  describe('branchData', () => {
    it('不应为空', () => {
      expect(Object.keys(branchData).length).toBeGreaterThan(0);
    });

    it('所有值应为非空字符串数组', () => {
      for (const [key, value] of Object.entries(branchData)) {
        expect(Array.isArray(value), `键 "${key}" 的值应为数组`).toBe(true);
        expect(value.length, `键 "${key}" 的值不应为空数组`).toBeGreaterThan(0);
      }
    });
  });
});
