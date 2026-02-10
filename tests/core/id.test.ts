import { describe, it, expect, beforeEach } from 'vitest';
import { reverseId, filterId, getGenById, getItemsById, getChainById, getPairsById } from '../../src/core/id.js';
import { resetCaches } from '../setup.js';

// ============================================================================
// core/id 测试
// ============================================================================

describe('reverseId', () => {
  beforeEach(() => {
    resetCaches();
  });

  it('空字符串应返回空字符串数组', () => {
    expect(reverseId('', 1)).toEqual(['']);
  });

  it('应正确逆转父亲关系（男性视角）', () => {
    const result = reverseId('f', 1);
    expect(result).toContain('s');
  });

  it('应正确逆转父亲关系（女性视角）', () => {
    const result = reverseId('f', 0);
    expect(result).toContain('d');
  });

  it('应正确逆转母亲关系', () => {
    const result = reverseId('m', 1);
    expect(result).toContain('s');
  });

  it('应正确逆转丈夫关系', () => {
    const result = reverseId('h', 0);
    expect(result).toContain('w');
  });

  it('应正确逆转妻子关系', () => {
    const result = reverseId('w', 1);
    expect(result).toContain('h');
  });

  it('性别未知时应返回两种可能', () => {
    const result = reverseId('f', -1);
    expect(result.length).toBe(2);
  });

  it('应处理年龄修饰符的逆转', () => {
    const result = reverseId('f,ob&o', 1);
    expect(result.length).toBeGreaterThan(0);
  });

  // 复杂逆转
  it('应逆转复合关系链 f,f（祖父 → 孙子/孙女）', () => {
    const result = reverseId('f,f', 1);
    // 男性视角：祖父的逆转 → 孙子
    expect(result.some((r) => r.includes('s,s'))).toBe(true);
  });

  it('应逆转复合关系链 f,f（祖父 → 孙女，女性视角）', () => {
    const result = reverseId('f,f', 0);
    expect(result.some((r) => r.includes('s,d') || r.includes('d'))).toBe(true);
  });

  it('应逆转三代关系链 f,f,f（曾祖父）', () => {
    const result = reverseId('f,f,f', 1);
    expect(result.length).toBeGreaterThan(0);
  });

  it('应逆转含兄弟的关系链 f,ob', () => {
    const result = reverseId('f,ob', 1);
    expect(result.length).toBeGreaterThan(0);
  });

  it('应逆转含配偶的关系链 h,f', () => {
    const result = reverseId('h,f', 0);
    expect(result.length).toBeGreaterThan(0);
  });
});

describe('filterId', () => {
  it('应去除重复项', () => {
    const result = filterId(['f', 'f', 'm']);
    expect(result).toEqual(['f', 'm']);
  });

  it('空数组应返回空数组', () => {
    expect(filterId([])).toEqual([]);
  });

  it('应保留不同的关系链', () => {
    const result = filterId(['f', 'm', 'f,f']);
    expect(result).toContain('f');
    expect(result).toContain('m');
    expect(result).toContain('f,f');
  });

  it('应过滤冗余的年龄变体', () => {
    const result = filterId(['xb', 'ob']);
    expect(result.length).toBeGreaterThan(0);
  });
});

describe('getGenById', () => {
  it('父亲应为 +1 代', () => {
    expect(getGenById('f')).toBe(1);
  });

  it('母亲应为 +1 代', () => {
    expect(getGenById('m')).toBe(1);
  });

  it('儿子应为 -1 代', () => {
    expect(getGenById('s')).toBe(-1);
  });

  it('女儿应为 -1 代', () => {
    expect(getGenById('d')).toBe(-1);
  });

  it('祖父应为 +2 代', () => {
    expect(getGenById('f,f')).toBe(2);
  });

  it('同辈关系应为 0 代', () => {
    expect(getGenById('ob')).toBe(0);
    expect(getGenById('xb')).toBe(0);
    expect(getGenById('h')).toBe(0);
    expect(getGenById('w')).toBe(0);
  });

  it('父亲的兄弟应为 +1 代', () => {
    expect(getGenById('f,ob')).toBe(1);
  });

  it('应忽略年龄修饰符', () => {
    expect(getGenById('f&o')).toBe(1);
    expect(getGenById('s&l')).toBe(-1);
  });

  // 复杂世代计算
  it('曾祖父应为 +3 代', () => {
    expect(getGenById('f,f,f')).toBe(3);
  });

  it('高祖父应为 +4 代', () => {
    expect(getGenById('f,f,f,f')).toBe(4);
  });

  it('天祖父应为 +5 代', () => {
    expect(getGenById('f,f,f,f,f')).toBe(5);
  });

  it('烈祖父应为 +6 代', () => {
    expect(getGenById('f,f,f,f,f,f')).toBe(6);
  });

  it('玄孙应为 -4 代', () => {
    expect(getGenById('s,s,s,s')).toBe(-4);
  });

  it('来孙应为 -5 代', () => {
    expect(getGenById('s,s,s,s,s')).toBe(-5);
  });

  it('混合父母链应正确计算', () => {
    // f,m = 爸爸的妈妈 = +2 代
    expect(getGenById('f,m')).toBe(2);
    // m,f = 妈妈的爸爸 = +2 代
    expect(getGenById('m,f')).toBe(2);
  });

  it('跨辈旁系应正确计算', () => {
    // f,ob = 爸爸的哥哥 = +1 代（f=+1, ob=0）
    expect(getGenById('f,ob')).toBe(1);
    // f,ob,s = 爸爸的哥哥的儿子 = 0 代（f=+1, ob=0, s=-1）
    expect(getGenById('f,ob,s')).toBe(0);
    // f,f,ob,s,s = 爸爸的爸爸的哥哥的孙子 = 0 代
    expect(getGenById('f,f,ob,s,s')).toBe(0);
  });

  it('含配偶的链应正确计算', () => {
    // f,ob,w = 伯母 = +1 代（h/w 不影响世代）
    expect(getGenById('f,ob,w')).toBe(1);
    // h,f = 公公 = +1 代
    expect(getGenById('h,f')).toBe(1);
    // w,f,f = 祖岳父 = +2 代
    expect(getGenById('w,f,f')).toBe(2);
  });
});

describe('getItemsById', () => {
  beforeEach(() => {
    resetCaches();
  });

  it('应返回父亲的称谓', () => {
    const items = getItemsById('f');
    expect(items.length).toBeGreaterThan(0);
  });

  it('应返回母亲的称谓', () => {
    const items = getItemsById('m');
    expect(items.length).toBeGreaterThan(0);
  });

  it('应返回祖父的称谓', () => {
    const items = getItemsById('f,f');
    expect(items.length).toBeGreaterThan(0);
  });

  it('应缓存结果（第二次调用应返回相同结果）', () => {
    const first = getItemsById('f');
    const second = getItemsById('f');
    expect(first).toEqual(second);
  });

  // 复杂称谓查找
  it('应返回曾祖父的称谓', () => {
    const items = getItemsById('f,f,f');
    expect(items.length).toBeGreaterThan(0);
  });

  it('应返回高祖父的称谓', () => {
    const items = getItemsById('f,f,f,f');
    expect(items.length).toBeGreaterThan(0);
  });

  it('应返回伯父的称谓（f,ob）', () => {
    const items = getItemsById('f,ob');
    expect(items.length).toBeGreaterThan(0);
  });

  it('应返回叔父的称谓（f,lb）', () => {
    const items = getItemsById('f,lb');
    expect(items.length).toBeGreaterThan(0);
  });

  it('应返回玄孙的称谓（s,s,s,s）', () => {
    const items = getItemsById('s,s,s,s');
    expect(items.length).toBeGreaterThan(0);
  });

  it('应返回伯母的称谓（f,ob,w）', () => {
    const items = getItemsById('f,ob,w');
    expect(items.length).toBeGreaterThan(0);
  });
});

describe('getChainById', () => {
  beforeEach(() => {
    resetCaches();
  });

  it('应返回关系链的中文描述', () => {
    const chain = getChainById('f');
    expect(chain).toBeDefined();
    expect(typeof chain).toBe('string');
  });

  it('应返回复合关系链的中文描述', () => {
    const chain = getChainById('f,m');
    expect(chain).toBeDefined();
    expect(chain).toContain('的');
  });

  it('指定男性性别时应正常返回', () => {
    const chain = getChainById('xb', 1);
    expect(chain).toBeDefined();
  });

  // 复杂关系链描述
  it('应返回深层关系链的中文描述（f,f,f）', () => {
    const chain = getChainById('f,f,f');
    expect(chain).toBeDefined();
    // 应包含多个"的"连接
    expect(chain!.split('的').length).toBeGreaterThanOrEqual(3);
  });

  it('应返回含配偶的关系链描述（f,ob,w）', () => {
    const chain = getChainById('f,ob,w');
    expect(chain).toBeDefined();
    expect(chain!.includes('的')).toBe(true);
  });

  it('应返回含兄弟姐妹的关系链描述（f,ob,s）', () => {
    const chain = getChainById('f,ob,s');
    expect(chain).toBeDefined();
  });
});

describe('getPairsById', () => {
  beforeEach(() => {
    resetCaches();
  });

  it('应返回父子合称', () => {
    const pairs = getPairsById('f', 's');
    expect(pairs.length).toBeGreaterThan(0);
    expect(pairs).toContain('父子');
  });

  it('应返回夫妻合称', () => {
    const pairs = getPairsById('h', 'w');
    expect(pairs.length).toBeGreaterThan(0);
    expect(pairs).toContain('夫妻');
  });

  it('应返回母女合称', () => {
    const pairs = getPairsById('m', 'd');
    expect(pairs.length).toBeGreaterThan(0);
    expect(pairs).toContain('母女');
  });

  it('无合称时应返回空数组', () => {
    const pairs = getPairsById('zzz', 'yyy');
    expect(pairs).toEqual([]);
  });

  // 复杂合称
  it('应返回父女合称', () => {
    const pairs = getPairsById('f', 'd');
    expect(pairs.length).toBeGreaterThan(0);
    expect(pairs).toContain('父女');
  });

  it('应返回母子合称', () => {
    const pairs = getPairsById('m', 's');
    expect(pairs.length).toBeGreaterThan(0);
    expect(pairs).toContain('母子');
  });

  it('应返回兄弟合称', () => {
    const pairs = getPairsById('ob', 'lb');
    expect(pairs.length).toBeGreaterThan(0);
    expect(pairs).toContain('兄弟');
  });

  it('应返回姐妹合称', () => {
    const pairs = getPairsById('os', 'ls');
    expect(pairs.length).toBeGreaterThan(0);
    expect(pairs).toContain('姐妹');
  });

  it('应返回兄妹合称', () => {
    const pairs = getPairsById('ob', 'ls');
    expect(pairs.length).toBeGreaterThan(0);
    expect(pairs).toContain('兄妹');
  });

  it('应返回姐弟合称', () => {
    const pairs = getPairsById('os', 'lb');
    expect(pairs.length).toBeGreaterThan(0);
    expect(pairs).toContain('姐弟');
  });
});
