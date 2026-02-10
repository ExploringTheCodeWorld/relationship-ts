import { describe, it, expect } from 'vitest';
import relationship from '../../src/index.js';

// ============================================================================
// relationship() 主函数集成测试
// ============================================================================

describe('relationship 集成测试', () => {
  describe('基本称谓查询', () => {
    it('应返回"爸爸的妈妈"的称谓', () => {
      const result = relationship({ text: '爸爸的妈妈' });
      expect(result.length).toBeGreaterThan(0);
      expect(result.some((r) => r.includes('奶奶') || r.includes('祖母'))).toBe(true);
    });

    it('应返回"妈妈的妈妈"的称谓', () => {
      const result = relationship({ text: '妈妈的妈妈' });
      expect(result.length).toBeGreaterThan(0);
      expect(result.some((r) => r.includes('姥姥') || r.includes('外婆') || r.includes('外祖母'))).toBe(true);
    });

    it('应返回"爸爸的爸爸"的称谓', () => {
      const result = relationship({ text: '爸爸的爸爸' });
      expect(result.length).toBeGreaterThan(0);
      expect(result.some((r) => r.includes('爷爷') || r.includes('祖父'))).toBe(true);
    });
  });

  describe('字符串表达式模式', () => {
    it('应解析自然语言表达式', () => {
      const result = relationship('爸爸的妈妈是谁？');
      expect(result.length).toBeGreaterThan(0);
    });

    it('应解析"称呼"类表达式', () => {
      const result = relationship('爸爸的妈妈称呼什么？');
      expect(result.length).toBeGreaterThan(0);
    });
  });

  describe('性别参数', () => {
    it('男性视角查询', () => {
      const result = relationship({ text: '爸爸', sex: 1 });
      expect(result.length).toBeGreaterThan(0);
    });

    it('女性视角查询', () => {
      const result = relationship({ text: '爸爸', sex: 0 });
      expect(result.length).toBeGreaterThan(0);
    });
  });

  describe('target 参数', () => {
    it('应计算两个对象之间的关系', () => {
      const result = relationship({ text: '爸爸', target: '哥哥' });
      expect(result.length).toBeGreaterThan(0);
    });
  });

  describe('type 参数', () => {
    it('chain 类型应返回关系链描述', () => {
      const result = relationship({ text: '爸爸', type: 'chain' });
      expect(result.length).toBeGreaterThan(0);
    });

    it('pair 类型应返回合称', () => {
      const result = relationship({ text: '爸爸', target: '妈妈', type: 'pair' });
      expect(result.length).toBeGreaterThan(0);
    });
  });

  describe('reverse 参数', () => {
    it('reverse=true 应返回反向称谓', () => {
      const result = relationship({ text: '爸爸', sex: 1, reverse: true });
      expect(result.length).toBeGreaterThan(0);
      expect(result.some((r) => r.includes('儿子') || r.includes('儿'))).toBe(true);
    });
  });

  describe('空输入处理', () => {
    it('空文本应返回空数组', () => {
      const result = relationship({ text: '' });
      expect(result).toEqual([]);
    });

    it('无法识别的文本应返回空数组', () => {
      const result = relationship({ text: '完全不存在的称谓xyz' });
      expect(result).toEqual([]);
    });
  });

  describe('setMode', () => {
    it('setMode 应该是一个函数', () => {
      expect(typeof relationship.setMode).toBe('function');
    });
  });

  describe('data 属性', () => {
    it('应暴露 data 属性', () => {
      expect(relationship.data).toBeDefined();
      expect(typeof relationship.data).toBe('object');
    });
  });

  // ========================================================================
  // 复杂关系查询
  // ========================================================================

  describe('五辈以上祖先', () => {
    it('高祖父（四代）', () => {
      const result = relationship({ text: '爸爸的爸爸的爸爸的爸爸' });
      expect(result).toContain('高祖父');
    });

    it('天祖父（五代）', () => {
      const result = relationship({ text: '爸爸的爸爸的爸爸的爸爸的爸爸' });
      expect(result).toContain('天祖父');
    });

    it('烈祖父（六代）', () => {
      const result = relationship({ text: '爸爸的爸爸的爸爸的爸爸的爸爸的爸爸' });
      expect(result).toContain('烈祖父');
    });

    it('天祖母（五代）', () => {
      const result = relationship({ text: '爸爸的爸爸的爸爸的爸爸的妈妈' });
      expect(result).toContain('天祖母');
    });
  });

  describe('深层后代', () => {
    it('玄孙（四代）', () => {
      const result = relationship({ text: '儿子的儿子的儿子的儿子' });
      expect(result).toContain('玄孙');
    });

    it('来孙（五代）', () => {
      const result = relationship({ text: '儿子的儿子的儿子的儿子的儿子' });
      expect(result).toContain('来孙');
    });

    it('晜孙（六代）', () => {
      const result = relationship({ text: '儿子的儿子的儿子的儿子的儿子的儿子' });
      expect(result).toContain('晜孙');
    });
  });

  describe('外祖辈深层', () => {
    it('外曾祖父', () => {
      const result = relationship({ text: '妈妈的爸爸的爸爸' });
      expect(result).toContain('外曾祖父');
    });

    it('外曾外祖父', () => {
      const result = relationship({ text: '妈妈的妈妈的爸爸' });
      expect(result).toContain('外曾外祖父');
    });

    it('外曾外曾外祖母', () => {
      const result = relationship({ text: '妈妈的妈妈的妈妈的妈妈' });
      expect(result).toContain('外曾外曾外祖母');
    });
  });

  describe('堂亲关系', () => {
    it('堂哥/堂弟', () => {
      const result = relationship({ text: '爸爸的哥哥的儿子' });
      expect(result.some((r) => r.includes('堂哥') || r.includes('堂弟'))).toBe(true);
    });

    it('堂侄', () => {
      const result = relationship({ text: '爸爸的哥哥的儿子的儿子' });
      expect(result.some((r) => r.includes('堂侄'))).toBe(true);
    });

    it('堂伯/堂叔', () => {
      const result = relationship({ text: '爸爸的爸爸的哥哥的儿子' });
      expect(result.some((r) => r.includes('堂伯') || r.includes('堂叔'))).toBe(true);
    });

    it('从堂兄/从堂弟', () => {
      const result = relationship({ text: '爸爸的爸爸的哥哥的孙子' });
      expect(result.some((r) => r.includes('从堂兄') || r.includes('从堂弟'))).toBe(true);
    });
  });

  describe('表亲关系', () => {
    it('舅表哥/舅表弟', () => {
      const result = relationship({ text: '妈妈的哥哥的儿子' });
      expect(result.some((r) => r.includes('舅表哥') || r.includes('舅表弟'))).toBe(true);
    });

    it('姑表哥/姑表弟', () => {
      const result = relationship({ text: '爸爸的姐姐的儿子' });
      expect(result.some((r) => r.includes('姑表哥') || r.includes('姑表弟'))).toBe(true);
    });

    it('姨姐/姨妹', () => {
      const result = relationship({ text: '妈妈的姐姐的女儿' });
      expect(result.some((r) => r.includes('姨姐') || r.includes('姨妹'))).toBe(true);
    });
  });

  describe('祖辈旁系', () => {
    it('伯公', () => {
      const result = relationship({ text: '爸爸的爸爸的哥哥' });
      expect(result).toContain('伯公');
    });

    it('叔公', () => {
      const result = relationship({ text: '爸爸的爸爸的弟弟' });
      expect(result).toContain('叔公');
    });

    it('姑奶奶', () => {
      const result = relationship({ text: '爸爸的爸爸的姐姐' });
      expect(result).toContain('姑奶奶');
    });

    it('伯外公', () => {
      const result = relationship({ text: '妈妈的爸爸的哥哥' });
      expect(result).toContain('伯外公');
    });

    it('姨外婆', () => {
      const result = relationship({ text: '妈妈的妈妈的姐姐' });
      expect(result).toContain('姨外婆');
    });
  });

  describe('曾祖辈旁系', () => {
    it('伯曾祖父', () => {
      const result = relationship({ text: '爸爸的爸爸的爸爸的哥哥' });
      expect(result).toContain('伯曾祖父');
    });

    it('姑曾祖母', () => {
      const result = relationship({ text: '爸爸的爸爸的爸爸的姐姐' });
      expect(result).toContain('姑曾祖母');
    });
  });

  describe('姻亲深层', () => {
    it('祖岳父', () => {
      const result = relationship({ text: '老婆的爸爸的爸爸' });
      expect(result).toContain('祖岳父');
    });

    it('外祖婆母', () => {
      const result = relationship({ text: '老公的妈妈的妈妈' });
      expect(result).toContain('外祖婆母');
    });

    it('亲家公', () => {
      const result = relationship({ text: '儿子的老婆的爸爸' });
      expect(result).toContain('亲家公');
    });

    it('亲家母', () => {
      const result = relationship({ text: '女儿的老公的妈妈' });
      expect(result).toContain('亲家母');
    });

    it('姑姻祖父', () => {
      const result = relationship({ text: '爸爸的姐姐的老公的爸爸' });
      expect(result).toContain('姑姻祖父');
    });
  });

  describe('跨辈复杂关系', () => {
    it('堂舅', () => {
      const result = relationship({ text: '妈妈的爸爸的哥哥的儿子' });
      expect(result).toContain('堂舅');
    });

    it('舅表甥男', () => {
      const result = relationship({ text: '妈妈的哥哥的女儿的儿子' });
      expect(result).toContain('舅表甥男');
    });

    it('兄弟眷母', () => {
      const result = relationship({ text: '哥哥的老婆的妈妈' });
      expect(result).toContain('兄弟眷母');
    });

    it('姊妹姻父', () => {
      const result = relationship({ text: '姐姐的老公的爸爸' });
      expect(result).toContain('姊妹姻父');
    });
  });

  describe('反向称谓（复杂）', () => {
    it('曾祖父反向应为曾孙', () => {
      const result = relationship({ text: '曾祖父', sex: 1, reverse: true });
      expect(result).toContain('曾孙');
    });

    it('高祖父反向应为玄孙', () => {
      const result = relationship({ text: '高祖父', sex: 1, reverse: true });
      expect(result).toContain('玄孙');
    });

    it('外婆反向（女性）应为外孙女', () => {
      const result = relationship({ text: '外婆', sex: 0, reverse: true });
      expect(result).toContain('外孙女');
    });

    it('爷爷反向（男性）应为孙子', () => {
      const result = relationship({ text: '爷爷', sex: 1, reverse: true });
      expect(result).toContain('孙子');
    });
  });

  describe('连襟/妯娌', () => {
    it('大姨夫', () => {
      const result = relationship({ text: '老婆的姐姐的老公' });
      expect(result).toContain('大姨夫');
    });

    it('大婶子', () => {
      const result = relationship({ text: '老公的哥哥的老婆' });
      expect(result).toContain('大婶子');
    });
  });
});
