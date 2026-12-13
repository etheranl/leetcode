# [3630. 划分数组得到最大异或运算和与运算之和 (Partition Array for Maximum XOR and AND)](https://leetcode.cn/problems/partition-array-for-maximum-xor-and-and/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`贪心`、`位运算`、`数组`、`数学`、`枚举`
>
> [力扣中文题面](https://leetcode.cn/problems/partition-array-for-maximum-xor-and-and/description/) · [LeetCode 英文题面](https://leetcode.com/problems/partition-array-for-maximum-xor-and-and/description/) · [源码文件](./3630%20Partition%20Array%20for%20Maximum%20XOR%20and%20AND.js)

## 题目描述

<p>给你一个整数数组 <code>nums</code>。</p>

<p>将数组划分为&nbsp;<strong>三&nbsp;</strong>个（可以为空）子序列 <code>A</code>、<code>B</code> 和 <code>C</code>，使得 <code>nums</code> 中的每个元素&nbsp;<strong>恰好&nbsp;</strong>属于一个子序列。</p>

<p>你的目标是&nbsp;<strong>最大化&nbsp;</strong>以下值：<code>XOR(A) + AND(B) + XOR(C)</code></p>

<p>其中：</p>

<ul>
	<li><code>XOR(arr)</code> 表示 <code>arr</code> 中所有元素的按位异或结果。如果 <code>arr</code> 为空，结果定义为 0。</li>
	<li><code>AND(arr)</code> 表示 <code>arr</code> 中所有元素的按位与结果。如果 <code>arr</code> 为空，结果定义为 0。</li>
</ul>

<p>返回可实现的最&nbsp;<strong>大</strong> 值。</p>

<p><strong>注意:</strong> 如果有多种划分方式得到相同的&nbsp;<strong>最大&nbsp;</strong>和，你可以按其中任何一种划分。</p>
<strong>子序列&nbsp;</strong>是指一个数组通过删除一些或不删除任何元素，不改变剩余元素的顺序得到的元素序列。

<p>&nbsp;</p>

<p><strong class="example">示例 1:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">nums = [2,3]</span></p>

<p><strong>输出:</strong> <span class="example-io">5</span></p>

<p><strong>解释:</strong></p>

<p>一个最优划分是：</p>

<ul>
	<li><code>A = [3], XOR(A) = 3</code></li>
	<li><code>B = [2], AND(B) = 2</code></li>
	<li><code>C = [], XOR(C) = 0</code></li>
</ul>

<p>最大值为: <code>XOR(A) + AND(B) + XOR(C) = 3 + 2 + 0 = 5</code>。因此，答案是 5。</p>
</div>

<p><strong class="example">示例 2:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">nums = [1,3,2]</span></p>

<p><strong>输出:</strong> <span class="example-io">6</span></p>

<p><strong>解释:</strong></p>

<p>一个最优划分是：</p>

<ul>
	<li><code>A = [1], XOR(A) = 1</code></li>
	<li><code>B = [2], AND(B) = 2</code></li>
	<li><code>C = [3], XOR(C) = 3</code></li>
</ul>

<p>最大值为: <code>XOR(A) + AND(B) + XOR(C) = 1 + 2 + 3 = 6</code>。因此，答案是 6。</p>
</div>

<p><strong class="example">示例 3:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">nums = [2,3,6,7]</span></p>

<p><strong>输出:</strong> <span class="example-io">15</span></p>

<p><strong>解释:</strong></p>

<p>一个最优划分是：</p>

<ul>
	<li><code>A = [7], XOR(A) = 7</code></li>
	<li><code>B = [2,3], AND(B) = 2</code></li>
	<li><code>C = [6], XOR(C) = 6</code></li>
</ul>

<p>最大值为: <code>XOR(A) + AND(B) + XOR(C) = 7 + 2 + 6 = 15</code>。因此，答案是 15。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 19</code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 将数组划成三部分 $A,B,C$，最大化 $(\textit{XOR}\,A)+(\textit{AND}\,B)+(\textit{XOR}\,C)$。 $n$ 不大时可用线性基处理 XOR 的可构造性。
>
> 全体异或为定值。注意到 $\textit{AND}\,B$ 是若干元素的按位与，可枚举 $B$ 的与值候选，或枚举一个作为 $B$ 上界的掩码。
>
> 对固定的 $\textit{AND}$ 贡献，剩余元素插入线性基，线性基能表示的最大异或与「全体剩余异或」组合成 $A,C$ 的异或之和。枚举与线性基的结合给出最优划分。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Partition into $A,B,C$ and maximize $(\textit{XOR}\,A)+(\textit{AND}\,B)+(\textit{XOR}\,C)$. A linear basis handles which XOR values are constructible.
>
> The XOR of the whole array is fixed. $\textit{AND}\,B$ is the bitwise AND of a subset, so we enumerate candidate AND masks.
>
> For a fixed AND contribution, insert the remaining values into a linear basis. The maximum XOR the basis can form, together with the XOR of the leftovers, yields the $A,C$ pair. Combining the enumeration with the basis gives the optimum.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入整数数组 nums"]) --> A["枚举子集 B 的掩码并计算其按位与 AND(B)"]
    A --> B["求补集剩余元素的总异或 remXor"]
    B --> C["将剩余元素按掩码 ~remXor 投影插入线性基"]
    C --> D["在二进制位从高到低贪心求线性基最大异或值 x"]
    D --> E["更新答案 max(ans, AND(B) + remXor + 2 * x)"]
    E --> Z(["遍历全掩码后返回最大和"])
```

## 代码实现 / Implementation

> 源码：[3630 Partition Array for Maximum XOR and AND.js](./3630%20Partition%20Array%20for%20Maximum%20XOR%20and%20AND.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/partition-array-for-maximum-xor-and-and/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
var maximizeXorAndXor = function(nums) {
  const n = nums.length;
  let maxVal = 0;
  for (let i = 0; i < n; i++) {
    if (nums[i] > maxVal) maxVal = nums[i];
  }
  const bitLen = maxVal === 0 ? 1 : 32 - Math.clz32(maxVal);

  const size = 1 << n;
  const fullMask = size - 1;
  const andArr = new Int32Array(size);
  const xorArr = new Int32Array(size);
  const orArr = new Int32Array(size);

  for (let mask = 1; mask < size; mask++) {
    const lb = mask & -mask;
    const prev = mask ^ lb;
    const i = 31 - Math.clz32(lb);
    andArr[mask] = prev ? andArr[prev] & nums[i] : nums[i];
    xorArr[mask] = xorArr[prev] ^ nums[i];
    orArr[mask] = orArr[prev] | nums[i];
  }

  const base = new Int32Array(bitLen);
  let result = 0;

  for (let mask = 0; mask < size; mask++) {
    const rem = fullMask ^ mask;
    const totalAnd = andArr[mask];
    const totalXor = xorArr[rem];
    const notXor = ~totalXor;
    if (totalAnd + totalXor + 2 * (orArr[rem] & notXor) <= result) continue;

    base.fill(0);
    for (let r = rem; r !== 0; r &= r - 1) {
      const i = 31 - Math.clz32(r & -r);
      let x = nums[i] & notXor;
      while (x !== 0) {
        const b = 31 - Math.clz32(x);
        if (base[b] === 0) {
          base[b] = x;
          break;
        }
        x ^= base[b];
      }
    }

    let maxXor = 0;
    for (let i = bitLen - 1; i >= 0; i--) {
      if (base[i] !== 0 && (maxXor ^ base[i]) > maxXor) {
        maxXor ^= base[i];
      }
    }

    const cand = totalAnd + totalXor + 2 * maxXor;
    if (cand > result) result = cand;
  }
  return result;
};
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 算法思路与实现参考自 [kamyu104/LeetCode-Solutions](https://github.com/kamyu104/LeetCode-Solutions)。
- 题目来源：[力扣中文 #3630](https://leetcode.cn/problems/partition-array-for-maximum-xor-and-and/description/) · [LeetCode #3630](https://leetcode.com/problems/partition-array-for-maximum-xor-and-and/description/)。
