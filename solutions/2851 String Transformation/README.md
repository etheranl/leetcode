# [2851. 字符串转换 (String Transformation)](https://leetcode.cn/problems/string-transformation/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数学`、`字符串`、`动态规划`、`字符串匹配`
>
> [力扣中文题面](https://leetcode.cn/problems/string-transformation/description/) · [LeetCode 英文题面](https://leetcode.com/problems/string-transformation/description/) · [源码文件](./2851%20String%20Transformation.js)

## 题目描述

<p>给你两个长度都为 <code>n</code>&nbsp;的字符串&nbsp;<code>s</code> 和&nbsp;<code>t</code>&nbsp;。你可以对字符串 <code>s</code>&nbsp;执行以下操作：</p>

<ul>
	<li>将 <code>s</code>&nbsp;长度为 <code>l</code>&nbsp;（<code>0 &lt; l &lt; n</code>）的 <strong>后缀字符串</strong>&nbsp;删除，并将它添加在 <code>s</code>&nbsp;的开头。<br />
	比方说，<code>s = 'abcd'</code>&nbsp;，那么一次操作中，你可以删除后缀&nbsp;<code>'cd'</code>&nbsp;，并将它添加到&nbsp;<code>s</code>&nbsp;的开头，得到&nbsp;<code>s = 'cdab'</code>&nbsp;。</li>
</ul>

<p>给你一个整数&nbsp;<code>k</code>&nbsp;，请你返回&nbsp;<strong>恰好</strong> <code>k</code>&nbsp;次操作将<em>&nbsp;</em><code>s</code> 变为<em>&nbsp;</em><code>t</code>&nbsp;的方案数。</p>

<p>由于答案可能很大，返回答案对&nbsp;<code>10<sup>9</sup> + 7</code>&nbsp;<strong>取余</strong>&nbsp;后的结果。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<b>输入：</b>s = "abcd", t = "cdab", k = 2
<b>输出：</b>2
<b>解释：</b>
第一种方案：
第一次操作，选择 index = 3 开始的后缀，得到 s = "dabc" 。
第二次操作，选择 index = 3 开始的后缀，得到 s = "cdab" 。

第二种方案：
第一次操作，选择 index = 1 开始的后缀，得到 s = "bcda" 。
第二次操作，选择 index = 1 开始的后缀，得到 s = "cdab" 。
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<b>输入：</b>s = "ababab", t = "ababab", k = 1
<b>输出：</b>2
<b>解释：</b>
第一种方案：
选择 index = 2 开始的后缀，得到 s = "ababab" 。

第二种方案：
选择 index = 4 开始的后缀，得到 s = "ababab" 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= s.length &lt;= 5 * 10<sup>5</sup></code></li>
	<li><code>1 &lt;= k &lt;= 10<sup>15</sup></code></li>
	<li><code>s.length == t.length</code></li>
	<li><code>s</code> 和&nbsp;<code>t</code>&nbsp;都只包含小写英文字母。</li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 每次操作是把 $s$ 旋转一位，结果可由 $s[0]$ 的新下标表示。在 $s+t+t$ 上做 Z 函数，即可找出哪些旋转与 $t$ 相同。 $k$ 次旋转的方案数只区分「回到原串」与「其它旋转」两类，转移是常系数线性递推，用矩阵快速幂在 $O(\log k)$ 内求出后再按匹配位置累加。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Each operation rotates $s$ by one, so a string is identified by the new index of $s[0]$. The Z-array of $s+t+t$ lists the rotations that equal $t$. After $k$ moves we only distinguish the original rotation from the others; that two-state recurrence is a matrix power, after which we add the matching offsets.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入串 s, t 与操作次数 k"]) --> A["对拼接串 s + t + t 计算 Z 函数"]
    A --> B["统计所有旋转位置中能匹配 t 的数量"]
    B --> C["构造 2×2 矩阵刻画回到原位与异位状态的转移"]
    C --> D["矩阵快速幂在 O(log k) 内求 k 步方案数"]
    D --> E["按原位是否匹配 t 汇总对应合法旋转的方案"]
    E --> Z(["取模 1e9+7 返回总方案数"])
```

## 代码实现 / Implementation

> 源码：[2851 String Transformation.js](./2851%20String%20Transformation.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/string-transformation/description/
 */

/**
 * @param {string} s
 * @param {string} t
 * @param {number} k
 * @return {number}
 */
var numberOfWays = function(s, t, k) {
  const MOD = 1000000007n;
  const n = s.length;

  const matMul = (a, b) => [
    [
      (a[0][0] * b[0][0] + a[0][1] * b[1][0]) % MOD,
      (a[0][0] * b[0][1] + a[0][1] * b[1][1]) % MOD,
    ],
    [
      (a[1][0] * b[0][0] + a[1][1] * b[1][0]) % MOD,
      (a[1][0] * b[0][1] + a[1][1] * b[1][1]) % MOD,
    ],
  ];

  let res = [
    [1n, 0n],
    [0n, 1n],
  ];
  let base = [
    [0n, 1n],
    [BigInt(n - 1), BigInt(n - 2)],
  ];
  let exp = BigInt(k);
  while (exp > 0n) {
    if (exp & 1n) res = matMul(res, base);
    base = matMul(base, base);
    exp >>= 1n;
  }
  const dp0 = Number(res[0][0]);
  const dp1 = Number(res[0][1]);

  const combined = s + t + t;
  const len = combined.length;
  const z = new Int32Array(len);
  for (let i = 1, l = 0, r = 0; i < len; i++) {
    if (i <= r && z[i - l] < r - i + 1) {
      z[i] = z[i - l];
    } else {
      let zi = Math.max(0, r - i + 1);
      while (
        i + zi < len &&
        combined.charCodeAt(i + zi) === combined.charCodeAt(zi)
      ) {
        zi++;
      }
      z[i] = zi;
    }
    if (i + z[i] - 1 > r) {
      l = i;
      r = i + z[i] - 1;
    }
  }

  const MOD_NUM = 1000000007;
  let ans = 0;
  for (let i = n; i < n * 2; i++) {
    if (z[i] >= n) {
      ans += i === n ? dp0 : dp1;
      if (ans >= MOD_NUM) ans -= MOD_NUM;
    }
  }
  return ans;
};
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2851](https://leetcode.cn/problems/string-transformation/description/) · [LeetCode #2851](https://leetcode.com/problems/string-transformation/description/)。
