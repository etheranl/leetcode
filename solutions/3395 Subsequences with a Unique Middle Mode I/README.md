# [3395. 唯一中间众数子序列 I (Subsequences with a Unique Middle Mode I)](https://leetcode.cn/problems/subsequences-with-a-unique-middle-mode-i/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`数学`、`组合数学`
>
> [力扣中文题面](https://leetcode.cn/problems/subsequences-with-a-unique-middle-mode-i/description/) · [LeetCode 英文题面](https://leetcode.com/problems/subsequences-with-a-unique-middle-mode-i/description/) · [源码文件](./3395%20Subsequences%20with%20a%20Unique%20Middle%20Mode%20I.js)

## 题目描述

<p>给你一个整数数组&nbsp;<code>nums</code>&nbsp;，请你求出&nbsp;<code>nums</code>&nbsp;中大小为 5 的 <span data-keyword="subsequence-array">子序列</span> 的数目，它是 <strong>唯一中间众数序列</strong>&nbsp;。</p>

<p>由于答案可能很大，请你将答案对&nbsp;<code>10<sup>9</sup> + 7</code>&nbsp;<strong>取余</strong>&nbsp;后返回。</p>

<p><strong>众数</strong>&nbsp;指的是一个数字序列中出现次数 <strong>最多</strong>&nbsp;的元素。</p>

<p>如果一个数字序列众数只有一个，我们称这个序列有 <strong>唯一众数</strong>&nbsp;。</p>

<p>一个大小为 5 的数字序列&nbsp;<code>seq</code>&nbsp;，如果它中间的数字（<code>seq[2]</code>）是唯一众数，那么称它是&nbsp;<strong>唯一中间众数</strong>&nbsp;序列。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>nums = [1,1,1,1,1,1]</span></p>

<p><span class="example-io"><b>输出：</b>6</span></p>

<p><strong>解释：</strong></p>

<p><code>[1, 1, 1, 1, 1]</code>&nbsp;是唯一长度为 5 的子序列。1 是它的唯一中间众数。有 6 个这样的子序列，所以返回 6 。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>nums = [1,2,2,3,3,4]</span></p>

<p><span class="example-io"><b>输出：</b>4</span></p>

<p><b>解释：</b></p>

<p><code>[1, 2, 2, 3, 4]</code> 和&nbsp;<code>[1, 2, 3, 3, 4]</code>&nbsp;都有唯一中间众数，因为子序列中下标为 2 的元素在子序列中出现次数最多。<code>[1, 2, 2, 3, 3]</code>&nbsp;没有唯一中间众数，因为&nbsp;2 和 3 都出现了两次。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>nums = [0,1,2,3,4,5,6,7,8]</span></p>

<p><span class="example-io"><b>输出：</b>0</span></p>

<p><strong>解释：</strong></p>

<p>没有长度为 5 的唯一中间众数子序列。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>5 &lt;= nums.length &lt;= 1000</code></li>
	<li><code><font face="monospace">-10<sup>9</sup> &lt;= nums[i] &lt;= 10<sup>9</sup></font></code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 长度为 $5$ 的子序列，中间项是唯一众数。 $n \le 1000$，枚举中间下标后，左右各选两个下标。
>
> 暴力 $O(n^5)$ 不可行。固定中点 $x=\textit{nums}[i]$ 后，按左右出现次数分类：中点必须出现得比任何其他值更频繁。
>
> 用左右频率表组合计数，减去中点不唯一或不为众数的情况。对每个 $i$ 做 $O(n)$ 预处理后， $O(1)$ 或 $O(|\Sigma|)$ 统计。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> A length-$5$ subsequence is counted when its middle value is the unique mode. With $n \le 1000$ we fix the middle index and pick two indices on each side.
>
> A raw $O(n^5)$ search fails. After fixing $x=\textit{nums}[i]$, we classify left/right frequencies so that $x$ occurs strictly more often than every other value.
>
> Combine left and right frequency tables, subtracting cases where $x$ is tied or not the mode. With $O(n)$ prefix maps at $i$, each middle is $O(1)$ or $O(|\Sigma|)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["初始化左右哈希频次表 left 与 right"]
    A --> B["遍历中心位置 i 并动态更新左右频次"]
    B --> C["计算左右各选 2 个的总合法五元组数"]
    C --> D["按中心值出现次数减掉众数不唯一非法方案"]
    D --> E["累加结果并对 1000000007 取模"]
    E --> Z(["返回唯一中间众数子序列数"])
```

## 代码实现 / Implementation

> 源码：[3395 Subsequences with a Unique Middle Mode I.js](./3395%20Subsequences%20with%20a%20Unique%20Middle%20Mode%20I.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/subsequences-with-a-unique-middle-mode-i/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
var subsequencesWithMiddleMode = function(nums) {
  const MOD = 1000000007n;
  const n = nums.length;
  const nC2 = (x) => (x * (x - 1n)) >> 1n;

  const left = new Map();
  const right = new Map();
  for (let i = 0; i < n; i++) {
    const x = nums[i];
    right.set(x, (right.get(x) || 0n) + 1n);
  }

  let leftXSq = 0n;
  let rightXSq = 0n;
  let leftXRightX = 0n;
  let leftXSqRightX = 0n;
  let leftXRightXSq = 0n;
  for (const c of right.values()) {
    rightXSq += c * c;
  }

  let res = 0n;
  for (let i = 0; i < n; i++) {
    const v = nums[i];
    const lv = left.get(v) || 0n;
    let rv = right.get(v) || 0n;

    leftXSq -= lv * lv;
    rightXSq -= rv * rv;
    leftXRightX -= lv * rv;
    leftXSqRightX -= lv * lv * rv;
    leftXRightXSq -= lv * rv * rv;

    rv -= 1n;
    right.set(v, rv);

    const l = BigInt(i);
    const r = BigInt(n - 1 - i);
    const lOther = l - lv;
    const rOther = r - rv;

    res += nC2(l) * nC2(r);
    res -= nC2(lOther) * nC2(rOther);
    res -= (((leftXSq - lOther) * rOther - (leftXSqRightX - leftXRightX)) * rv) >> 1n;
    res -= (((rightXSq - rOther) * lOther - (leftXRightXSq - leftXRightX)) * lv) >> 1n;
    res -= lv * leftXRightX * rOther - lv * leftXRightXSq;
    res -= rv * leftXRightX * lOther - rv * leftXSqRightX;
    res -= (rv * (leftXSqRightX - leftXRightX)) >> 1n;
    res -= (lv * (leftXRightXSq - leftXRightX)) >> 1n;

    const newLv = lv + 1n;
    left.set(v, newLv);
    leftXSq += newLv * newLv;
    rightXSq += rv * rv;
    leftXRightX += newLv * rv;
    leftXSqRightX += newLv * newLv * rv;
    leftXRightXSq += newLv * rv * rv;
  }

  return Number(((res % MOD) + MOD) % MOD);
};
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 算法思路与实现参考自 [kamyu104/LeetCode-Solutions](https://github.com/kamyu104/LeetCode-Solutions)。
- 题目来源：[力扣中文 #3395](https://leetcode.cn/problems/subsequences-with-a-unique-middle-mode-i/description/) · [LeetCode #3395](https://leetcode.com/problems/subsequences-with-a-unique-middle-mode-i/description/)。
