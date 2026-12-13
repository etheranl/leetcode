# [420. 强密码检验器 (Strong Password Checker)](https://leetcode.cn/problems/strong-password-checker/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`贪心`、`字符串`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/strong-password-checker/description/) · [LeetCode 英文题面](https://leetcode.com/problems/strong-password-checker/description/) · [源码文件](./420%20Strong%20Password%20Checker.js)

## 题目描述

<p>满足以下条件的密码被认为是强密码：</p>

<ul>
	<li>由至少 <code>6</code> 个，至多 <code>20</code> 个字符组成。</li>
	<li>包含至少 <strong>一个小写 </strong>字母，至少&nbsp;<strong>一个大写</strong> 字母，和至少&nbsp;<strong>一个数字</strong> 。</li>
	<li>不包含连续三个重复字符 (比如 <code>"B<em><strong>aaa</strong></em>bb0"</code> 是弱密码, 但是&nbsp;<code>"B<em><strong>aa</strong></em>b<em><strong>a</strong></em>0"</code> 是强密码)。</li>
</ul>

<p>给你一个字符串 <code>password</code> ，返回&nbsp;<em>将 <code>password</code> 修改到满足强密码条件需要的最少修改步数。如果 <code>password</code> 已经是强密码，则返回 <code>0</code> 。</em></p>

<p>在一步修改操作中，你可以：</p>

<ul>
	<li>插入一个字符到 <code>password</code> ，</li>
	<li>从 <code>password</code> 中删除一个字符，或</li>
	<li>用另一个字符来替换 <code>password</code> 中的某个字符。</li>
</ul>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>password = "a"
<strong>输出：</strong>5
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>password = "aA1"
<strong>输出：</strong>3
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>password = "1337C0d3"
<strong>输出：</strong>0
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= password.length &lt;= 50</code></li>
	<li><code>password</code> 由字母、数字、点 <code>'.'</code> 或者感叹号 <code>'!'</code> 组成</li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 强密码同时约束长度、字符种类与连续三段。插入、删除、替换对三类缺口的收益不同，不能只算一种操作。
>
> 按长度分类： $n<6$ 时插入既补长度也补种类； $6\le n\le 20$ 时用替换拆开长度为 $3$ 的连续段，并与缺的种类取最大； $n>20$ 必须先删除，且优先删掉「长度 $\bmod 3=0$」的连续段，因为一次删除就能少一次替换。
>
> 分类讨论把互相耦合的三种操作拆开，使每种长度只处理当时真正必需的修改。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> A strong password constrains length, character classes, and runs of three identical letters. Insert, delete, and replace help those gaps differently, so one operation type is not enough.
>
> Split by length. If $n<6$, inserts cover both length and missing classes. If $6\le n\le 20$, replacements break runs of length $3$, then take the max with missing classes. If $n>20$, deletions are mandatory; spend them first on runs whose length is $0\bmod 3$, because one delete removes one later replacement.
>
> The case split isolates the operation that is actually required for each length.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入待检密码 password"]) --> A["统计缺失字符类型 missing 与连续 3+ 字符段"]
    A --> B{"判断密码长度 n 所属区间?"}
    B -->|"n 小于 6"| C["补齐长度或类型，返回 max(6 - n, missing)"]
    B -->|"6 ≤ n ≤ 20"| D["只做替换修复，返回 max(replace, missing)"]
    B -->|"n 大于 20"| E["优先删除长度 mod 3 为 0/1/2 的段抵消替换"]
    E --> F["返回 (n - 20) + max(剩余替换, missing)"]
    C --> Z(["输出最少修改步数"])
    D --> Z
    F --> Z
```

## 代码实现 / Implementation

> 源码：[420 Strong Password Checker.js](./420%20Strong%20Password%20Checker.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/strong-password-checker/description/
 */

/**
 * @param {string} password
 * @return {number}
 */
var strongPasswordChecker = function (password) {
  const n = password.length;
  let missing = 3;
  if (/[a-z]/.test(password)) missing--;
  if (/[A-Z]/.test(password)) missing--;
  if (/\d/.test(password)) missing--;
  let replace = 0, one = 0, two = 0;
  for (let i = 0; i < n;) {
    let j = i;
    while (j < n && password[j] === password[i]) j++;
    const len = j - i;
    if (len >= 3) {
      replace += Math.floor(len / 3);
      if (len % 3 === 0) one++;
      else if (len % 3 === 1) two++;
    }
    i = j;
  }
  if (n < 6) return Math.max(missing, 6 - n);
  if (n <= 20) return Math.max(missing, replace);
  const remove = n - 20;
  replace -= Math.min(remove, one);
  replace -= Math.floor(Math.min(Math.max(remove - one, 0), two * 2) / 2);
  replace -= Math.floor(Math.max(remove - one - 2 * two, 0) / 3);
  return remove + Math.max(missing, replace);
};
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #420](https://leetcode.cn/problems/strong-password-checker/description/) · [LeetCode #420](https://leetcode.com/problems/strong-password-checker/description/)。
