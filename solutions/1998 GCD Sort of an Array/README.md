# [1998. 数组的最大公因数排序 (GCD Sort of an Array)](https://leetcode.cn/problems/gcd-sort-of-an-array/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`并查集`、`数组`、`数学`、`最大公约数`、`数论`、`排序`、`质因数分解`、`欧几里得算法`
>
> [力扣中文题面](https://leetcode.cn/problems/gcd-sort-of-an-array/description/) · [LeetCode 英文题面](https://leetcode.com/problems/gcd-sort-of-an-array/description/) · [源码文件](./1998%20GCD%20Sort%20of%20an%20Array.js)

## 题目描述

<p>给你一个整数数组 <code>nums</code> ，你可以在 <code>nums</code> 上执行下述操作 <strong>任意次</strong> ：</p>

<ul>
	<li>如果 <code>gcd(nums[i], nums[j]) &gt; 1</code> ，交换 <code>nums[i]</code> 和 <code>nums[j]</code> 的位置。其中 <code>gcd(nums[i], nums[j])</code> 是&nbsp;<code>nums[i]</code> 和 <code>nums[j]</code> 的最大公因数。</li>
</ul>

<p>如果能使用上述交换方式将 <code>nums</code> 按 <strong>非递减顺序</strong> 排列，返回 <code>true</code> ；否则，返回 <code>false</code> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [7,21,3]
<strong>输出：</strong>true
<strong>解释：</strong>可以执行下述操作完成对 [7,21,3] 的排序：
- 交换 7 和 21 因为 gcd(7,21) = 7 。nums = [<u><strong>21</strong></u>,<u><strong>7</strong></u>,3]
- 交换 21 和 3 因为 gcd(21,3) = 3 。nums = [<u><strong>3</strong></u>,7,<u><strong>21</strong></u>]
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [5,2,6,2]
<strong>输出：</strong>false
<strong>解释：</strong>无法完成排序，因为 5 不能与其他元素交换。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>nums = [10,5,9,3,15]
<strong>输出：</strong>true
<strong>解释：</strong>
可以执行下述操作完成对 [10,5,9,3,15] 的排序：
- 交换 10 和 15 因为 gcd(10,15) = 5 。nums = [<u><strong>15</strong></u>,5,9,3,<u><strong>10</strong></u>]
- 交换 15 和 3 因为 gcd(15,3) = 3 。nums = [<u><strong>3</strong></u>,5,9,<u><strong>15</strong></u>,10]
- 交换 10 和 15 因为 gcd(10,15) = 5 。nums = [3,5,9,<u><strong>10</strong></u>,<u><strong>15</strong></u>]
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 3 * 10<sup>4</sup></code></li>
	<li><code>2 &lt;= nums[i] &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 若两数最大公因数大于 $1$ 则可交换，问能否排成非降序。传递闭包下，共享质因子的数属于同一可交换连通块。 $n$ 与值达 $10^5$，两两求 $\gcd$ 不可行。
>
> 线性筛列出每个数的质因子，并查集把数值与其质因子合并。排序后若某位置的原值与目标值不在同一连通块，则无法换到该位。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Two numbers may be swapped if their gcd exceeds $1$; we ask whether the array can become sorted. Numbers that share a prime factor lie in one swap component. Pairwise gcd is too slow for values up to $10^5$.
>
> Sieve each value's primes and union the value with those primes. After sorting, a mismatch whose two numbers are in different components cannot be swapped into place.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["预处理每个数的最小质因子 minPrime 并初始化并查集"]
    A --> B["对每个元素 x 分解质因子 p，将 x 与 p 在并查集中合并"]
    B --> C["复制并升序排序原数组得到 sortedNums"]
    C --> D["逐位比较下标 i 的 nums[i] 与 sortedNums[i]"]
    D --> E{"find(nums[i]) == find(sortedNums[i])?"}
    E -->|"否"| F(["处于不同连通块无法交换，返回 false"])
    E -->|"是"| D
    D -->|"全部匹配"| Z(["返回 true"])
```

## 代码实现 / Implementation

> 源码：[1998 GCD Sort of an Array.js](./1998%20GCD%20Sort%20of%20an%20Array.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/gcd-sort-of-an-array/description/
 */

/**
 * @param {number[]} nums
 * @return {boolean}
 */
var gcdSort = function(nums) {
  const maxNum = Math.max(...nums);
  const parent = new Array(maxNum + 1).fill().map((_, i) => i);
  const minPrime = new Array(maxNum + 1).fill(0);
  for (let i = 2; i <= maxNum; i++) {
    if (minPrime[i] === 0) {
      for (let j = i; j <= maxNum; j += i) {
        minPrime[j] = i;
      }
    }
  }

  const groups = new Map();
  for (const num of nums) {
    let curr = num;
    const primes = new Set();
    while (curr > 1) {
      const prime = minPrime[curr];
      primes.add(prime);
      curr /= prime;
    }
    for (const prime of primes) {
      if (!groups.has(prime)) groups.set(prime, []);
      groups.get(prime).push(num);
    }
  }

  for (const numbers of groups.values()) {
    for (let i = 1; i < numbers.length; i++) {
      union(numbers[i - 1], numbers[i], parent);
    }
  }

  const sorted = [...nums].sort((a, b) => a - b);
  for (let i = 0; i < nums.length; i++) {
    if (find(nums[i], parent) !== find(sorted[i], parent)) {
      return false;
    }
  }

  return true;

  function find(x, parent) {
    if (parent[x] !== x) parent[x] = find(parent[x], parent);
    return parent[x];
  }

  function union(x, y, parent) {
    parent[find(x, parent)] = find(y, parent);
  }
};
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- 题目来源：[力扣中文 #1998](https://leetcode.cn/problems/gcd-sort-of-an-array/description/) · [LeetCode #1998](https://leetcode.com/problems/gcd-sort-of-an-array/description/)。
