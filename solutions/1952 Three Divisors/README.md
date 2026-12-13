# [1952. 三除数 (Three Divisors)](https://leetcode.cn/problems/three-divisors/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数学`、`枚举`、`数论`、`筛法`、`质因数分解`
>
> [力扣中文题面](https://leetcode.cn/problems/three-divisors/description/) · [LeetCode 英文题面](https://leetcode.com/problems/three-divisors/description/) · [源码文件](./1952%20Three%20Divisors.js)

## 题目描述

<p>给你一个整数 <code>n</code> 。如果 <code>n</code> <strong>恰好有三个正除数</strong> ，返回 <code>true</code><em> </em>；否则，返回<em> </em><code>false</code> 。</p>

<p>如果存在整数 <code>k</code> ，满足 <code>n = k * m</code> ，那么整数 <code>m</code> 就是 <code>n</code> 的一个 <strong>除数</strong> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>n = 2
<strong>输出：</strong>false
<strong>解释：</strong>2 只有两个除数：1 和 2 。</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>n = 4
<strong>输出：</strong>true
<strong>解释：</strong>4 有三个除数：1、2 和 4 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 10<sup>4</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：枚举

> **思考**
>
> 恰有三个正因数的数必为某个素数的平方。 $n$ 不大，枚举 $2$ 到 $n-1$ 统计中间因数个数是否为 $1$ 即可判定。

一个数 $n$ 一定有 $1$ 和 $n$ 两个正除数，因此只需要枚举 $2$ 到 $n-1$ 之间的数，看它们是否是 $n$ 的正除数即可，是则累加计数器，最后判断计数器是否为 $1$ 即可。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为给定的整数。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> A number has exactly three positive divisors iff it is the square of a prime. $n$ is small, so counting divisors in $2..n-1$ and asking whether that count is $1$ suffices.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入正整数 n"]) --> A["初始化中间除数计数器 cnt=0，枚举 i 从 2 到 n-1"]
    A --> B{"n mod i 等于 0?"}
    B -->|"是"| C["除数计数 cnt 加 1"]
    B -->|"否"| D["继续枚举下一个 i"]
    C --> E{"是否枚举结束?"}
    D --> E
    E -->|"否"| A
    E -->|"是"| Z(["返回 cnt 是否恰好等于 1"])
```

## 代码实现 / Implementation

> 源码：[1952 Three Divisors.js](./1952%20Three%20Divisors.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/three-divisors/description/
 */

/**
 * @param {number} n
 * @return {boolean}
 */
var isThree = function (n) {
    let cnt = 0;
    for (let i = 2; i < n; ++i) {
        if (n % i == 0) {
            ++cnt;
        }
    }
    return cnt == 1;
};
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1952](https://leetcode.cn/problems/three-divisors/description/) · [LeetCode #1952](https://leetcode.com/problems/three-divisors/description/)。
