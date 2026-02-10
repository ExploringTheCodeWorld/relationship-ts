import { describe, it, expect } from 'vitest';
import { setMode, getMode } from '../../src/core/mode.js';

// ============================================================================
// mode 模式管理测试
// ============================================================================

describe('mode', () => {
  describe('getMode', () => {
    it('无参数时应返回基础模式数据', () => {
      const data = getMode();
      expect(data).toBeDefined();
      expect(typeof data).toBe('object');
      expect(Object.keys(data).length).toBeGreaterThan(0);
    });

    it('基础模式数据应包含常见关系链', () => {
      const data = getMode();
      expect(data['f']).toBeDefined();
      expect(data['m']).toBeDefined();
      expect(data['f']).toContain('爸爸');
    });

    it('不存在的模式应返回基础数据', () => {
      const base = getMode();
      const unknown = getMode('nonexistent_mode');
      // 不存在的模式应回退到基础数据
      expect(Object.keys(unknown).length).toBe(Object.keys(base).length);
    });
  });

  describe('setMode / getMode 联动', () => {
    it('设置自定义模式后应能获取', () => {
      const customData = {
        'f': ['老爸', '爹地'],
        'm': ['老妈', '妈咪'],
      };
      setMode('custom_test', customData);
      const result = getMode('custom_test');

      // 自定义数据应在前面
      expect(result['f']).toBeDefined();
      expect(result['f'][0]).toBe('老爸');
      expect(result['m'][0]).toBe('老妈');
    });

    it('自定义模式应与基础数据合并', () => {
      const customData = {
        'f': ['老爸'],
      };
      setMode('merge_test', customData);
      const result = getMode('merge_test');

      // 应包含自定义数据
      expect(result['f']).toContain('老爸');
      // 应包含基础数据中的其他关系链
      expect(result['m']).toBeDefined();
    });

    it('切换回默认模式应恢复基础数据', () => {
      setMode('temp', { 'f': ['临时爸爸'] });
      getMode('temp');
      const base = getMode();
      expect(base['f']).toContain('爸爸');
    });
  });
});
