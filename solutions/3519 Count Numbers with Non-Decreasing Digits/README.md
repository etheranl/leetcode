# [3519. 统计逐位非递减的整数 (Count Numbers with Non-Decreasing Digits )](https://leetcode.cn/problems/count-numbers-with-non-decreasing-digits/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数学`、`字符串`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/count-numbers-with-non-decreasing-digits/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-numbers-with-non-decreasing-digits/description/) · [源码文件](./3519%20Count%20Numbers%20with%20Non-Decreasing%20Digits.js)

## 题目描述

<p>给你两个以字符串形式表示的整数 <code>l</code> 和 <code>r</code>，以及一个整数 <code>b</code>。返回在区间 <code>[l, r]</code> （闭区间）内，以 <code>b</code> 进制表示时，其每一位数字为&nbsp;<strong>非递减&nbsp;</strong>顺序的整数个数。</p>

<p>整数逐位&nbsp;<strong>非递减</strong> 需要满足：当按从左到右（从最高有效位到最低有效位）读取时，每一位数字都大于或等于前一位数字。</p>

<p>由于答案可能非常大，请返回对&nbsp;<code>10<sup>9</sup> + 7</code>&nbsp;<strong>取余</strong>&nbsp;后的结果。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">l = "23", r = "28", b = 8</span></p>

<p><strong>输出：</strong> <span class="example-io">3</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>从 23 到 28 的数字在 8 进制下为：27、30、31、32、33 和 34。</li>
	<li>其中，27、33 和 34 的数字是非递减的。因此，输出为 3。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">l = "2", r = "7", b = 2</span></p>

<p><strong>输出：</strong> <span class="example-io">2</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>从 2 到 7 的数字在 2 进制下为：10、11、100、101、110 和 111。</li>
	<li>其中，11 和 111 的数字是非递减的。因此，输出为 2。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code><font face="monospace">1 &lt;= l.length &lt;= r.length &lt;= 100</font></code></li>
	<li><code>2 &lt;= b &lt;= 10</code></li>
	<li><code>l</code> 和 <code>r</code> 仅由数字（<code>0-9</code>）组成。</li>
	<li><code>l</code> 表示的值小于或等于 <code>r</code> 表示的值。</li>
	<li><code>l</code> 和 <code>r</code> 不包含前导零。</li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> $l$、 $r$ 长达 $100$ 位，不能枚举区间内每个数。所求为 $b$ 进制下数位非降的个数，可转化为 $f(r) - f(l-1)$。
>
> $f(x)$ 用数位 DP 计算：从高到低填写，当前位不小于上一位，并处理是否贴上界。模 $10^9+7$ 即可。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> $l$ and $r$ have up to $100$ digits, so walking the interval is impossible. Count integers whose base-$b$ digits are non-decreasing via $f(r) - f(l-1)$.
>
> $f(x)$ is a digit DP: fill from the high digit, never decrease, and track the upper-bound flag. Reduce modulo $10^9+7$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入大整数串 l、r 与进制 b"]) --> A["将 r 与 l - 1 转为 b 进制数字串"]
    A --> B["数位 DP 计算非降数个数 f(x)"]
    B --> C["状态记录当前位、前一位及上界贴合"]
    C --> D["分别求 f(r) 与 f(l - 1)"]
    D --> E["计算差值并对 10^9 + 7 取模"]
    E --> Z(["返回合法整数数目"])
```

## 代码实现 / Implementation

> 源码：[3519 Count Numbers with Non-Decreasing Digits.js](./3519%20Count%20Numbers%20with%20Non-Decreasing%20Digits.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-numbers-with-non-decreasing-digits/description/
 */

/**
 * @param {string} l
 * @param {string} r
 * @param {number} b
 * @return {number}
 */
var countNumbers = function(l, r, b) {
  const MOD = 1000000007n;
  const rVal = BigInt(r);
  const lVal = BigInt(l) - 1n;
  const rStr = rVal.toString(b);
  const maxN = rStr.length + b + 2;

  const fact = new Array(maxN + 1);
  const invFact = new Array(maxN + 1);
  fact[0] = 1n;
  for (let i = 1; i <= maxN; i++) {
    fact[i] = (fact[i - 1] * BigInt(i)) % MOD;
  }

  const modPow = (base, exp) => {
    let res = 1n;
    let a = base % MOD;
    let e = exp;
    while (e > 0n) {
      if (e & 1n) res = (res * a) % MOD;
      a = (a * a) % MOD;
      e >>= 1n;
    }
    return res;
  };

  invFact[maxN] = modPow(fact[maxN], MOD - 2n);
  for (let i = maxN; i >= 1; i--) {
    invFact[i - 1] = (invFact[i] * BigInt(i)) % MOD;
  }

  const nCr = (n, k) => {
    if (k < 0 || k > n) return 0n;
    return (((fact[n] * invFact[k]) % MOD) * invFact[n - k]) % MOD;
  };

  const countStr = (s) => {
    const len = s.length;
    let res = 0n;
    let prev = 0;
    let ok = true;
    for (let i = 0; i < len; i++) {
      const d = s.charCodeAt(i) - 48;
      if (prev > d) {
        ok = false;
        break;
      }
      const rem = len - 1 - i;
      for (let j = prev; j < d; j++) {
        res = (res + nCr(b - j + rem - 1, rem)) % MOD;
      }
      prev = d;
    }
    if (ok) res = (res + 1n) % MOD;
    return res;
  };

  const ans = (countStr(rStr) - countStr(lVal.toString(b)) + MOD) % MOD;
  return Number(ans);
};
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 算法思路与实现参考自 [kamyu104/LeetCode-Solutions](https://github.com/kamyu104/LeetCode-Solutions)。
- 题目来源：[力扣中文 #3519](https://leetcode.cn/problems/count-numbers-with-non-decreasing-digits/description/) · [LeetCode #3519](https://leetcode.com/problems/count-numbers-with-non-decreasing-digits/description/)。
