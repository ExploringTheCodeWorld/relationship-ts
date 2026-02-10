import { describe, it, expect } from 'vitest';
import { expressionRules } from '../../src/rules/expression.js';

// ============================================================================
// expressionRules 匹配测试
// ============================================================================

describe('expressionRules', () => {
  it('规则数组不应为空', () => {
    expect(expressionRules.length).toBeGreaterThan(0);
  });

  it('每条规则应包含 exp 和 opt', () => {
    for (const rule of expressionRules) {
      expect(rule.exp).toBeInstanceOf(RegExp);
      expect(typeof rule.opt).toBe('function');
    }
  });

  describe('规则1: X称呼Y什么', () => {
    const rule = expressionRules[0];

    it('应匹配"我称呼爸爸什么"', () => {
      const match = '我称呼爸爸什么'.match(rule.exp);
      expect(match).not.toBeNull();
      const opt = rule.opt(match!);
      expect(opt.text).toBe('爸爸');
      expect(opt.target).toBe('我');
    });

    it('应匹配"我应该叫妈妈什么？"', () => {
      const match = '我应该叫妈妈什么？'.match(rule.exp);
      expect(match).not.toBeNull();
    });

    it('不应匹配无关文本', () => {
      expect('今天天气不错'.match(rule.exp)).toBeNull();
    });
  });

  describe('规则2: X如何称呼Y', () => {
    const rule = expressionRules[1];

    it('应匹配"我如何称呼爸爸？"', () => {
      const match = '我如何称呼爸爸？'.match(rule.exp);
      expect(match).not.toBeNull();
      const opt = rule.opt(match!);
      expect(opt.text).toBe('爸爸');
      expect(opt.target).toBe('我');
    });

    it('应匹配"我怎么叫妈妈"', () => {
      const match = '我怎么叫妈妈'.match(rule.exp);
      expect(match).not.toBeNull();
    });
  });

  describe('规则3: X是Y的谁', () => {
    const rule = expressionRules[2];

    it('应匹配"爸爸是妈妈的谁"', () => {
      const match = '爸爸是妈妈的谁'.match(rule.exp);
      expect(match).not.toBeNull();
      const opt = rule.opt(match!);
      expect(opt.text).toBe('爸爸');
      expect(opt.target).toBe('妈妈');
    });

    it('text 含"的"时 type 应为 default', () => {
      const match = '爸爸的爸爸是妈妈的什么人'.match(rule.exp);
      expect(match).not.toBeNull();
      const opt = rule.opt(match!);
      expect(opt.type).toBe('default');
    });

    it('text 不含"的"时 type 应为 chain', () => {
      const match = '爸爸是妈妈的谁'.match(rule.exp);
      expect(match).not.toBeNull();
      const opt = rule.opt(match!);
      expect(opt.type).toBe('chain');
    });
  });

  describe('规则5: X和Y是什么关系', () => {
    const rule = expressionRules[4];

    it('应匹配"爸爸和妈妈是什么关系"', () => {
      const match = '爸爸和妈妈是什么关系'.match(rule.exp);
      expect(match).not.toBeNull();
      const opt = rule.opt(match!);
      expect(opt.type).toBe('pair');
    });

    it('应匹配"爸爸与妈妈之间是啥关系？"', () => {
      const match = '爸爸与妈妈之间是啥关系？'.match(rule.exp);
      expect(match).not.toBeNull();
    });
  });

  describe('规则7: X是什么意思', () => {
    const rule = expressionRules[6];

    it('应匹配"舅妈是什么意思"', () => {
      const match = '舅妈是什么意思'.match(rule.exp);
      expect(match).not.toBeNull();
      const opt = rule.opt(match!);
      expect(opt.text).toBe('舅妈');
      expect(opt.type).toBe('chain');
    });
  });

  describe('规则10: X是谁', () => {
    const rule = expressionRules[9];

    it('应匹配"舅妈是谁"', () => {
      const match = '舅妈是谁'.match(rule.exp);
      expect(match).not.toBeNull();
      const opt = rule.opt(match!);
      expect(opt.text).toBe('舅妈');
    });

    it('含"的"时 type 应为 default', () => {
      const match = '爸爸的妈妈是谁'.match(rule.exp);
      expect(match).not.toBeNull();
      const opt = rule.opt(match!);
      expect(opt.type).toBe('default');
    });
  });
});
