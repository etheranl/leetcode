# [3845. 最大子数组异或值 (Maximum Subarray XOR with Bounded Range)](https://leetcode.cn/problems/maximum-subarray-xor-with-bounded-range/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`位运算`、`字典树`、`队列`、`数组`、`前缀和`、`滑动窗口`、`单调队列`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-subarray-xor-with-bounded-range/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-subarray-xor-with-bounded-range/description/) · [源码文件](./3845%20Maximum%20Subarray%20XOR%20with%20Bounded%20Range.js)

## 题目描述

<p>给你一个非负整数数组 <code>nums</code> 和一个整数 <code>k</code>。</p>

<p>你需要选择 <code>nums</code> 的一个&nbsp;<strong>子数组</strong>，使得该子数组中元素的&nbsp;<strong>最大值&nbsp;</strong>与&nbsp;<strong>最小值&nbsp;</strong>之间的差值不超过 <code>k</code>。这个子数组的&nbsp;<strong>值&nbsp;</strong>定义为子数组中所有元素按位异或（XOR）的结果。</p>

<p>返回一个整数，表示所选子数组可能获得的<strong>&nbsp;最大值&nbsp;</strong>。</p>

<p><strong>子数组&nbsp;</strong>是数组中任意连续、<strong>非空</strong> 的元素序列。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [5,4,5,6], k = 2</span></p>

<p><strong>输出：</strong> <span class="example-io">7</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>选择子数组 <code>[5, <u><strong>4, 5, 6</strong></u>]</code>。</li>
	<li>该子数组中最大值与最小值的差为 <code>6 - 4 = 2 &lt;= k</code>。</li>
	<li>该子数组的值为 <code>4 XOR 5 XOR 6 = 7</code>。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [5,4,5,6], k = 1</span></p>

<p><strong>输出：</strong> <span class="example-io">6</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>选择子数组 <code>[5, 4, 5, <u><strong>6</strong></u>]</code>。</li>
	<li>该子数组中最大值与最小值的差为 <code>6 - 6 = 0 &lt;= k</code>。</li>
	<li>该子数组的值为 6。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 4 * 10<sup>4</sup></code></li>
	<li><code>0 &lt;= nums[i] &lt; 2<sup>15</sup></code></li>
	<li><code>0 &lt;= k &lt; 2<sup>15</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 子数组须满足 $\max-\min \le k$，并最大化子数组异或。 $n \le 4 \times 10^4$，值域小于 $2^{15}$。
>
> 子数组异或等于两端前缀异或之差。固定右端后，合法左端构成一个 $\max-\min$ 受限的窗口，需在该窗口的前缀中查最大异或。
>
> 单调队列维护窗口最值以收缩左端；二进制 trie 按前缀异或插入、删除，并贪心走相反位查询最大异或。
>
> 右端递增时窗口与 trie 同步滑动，每个前缀进出一次。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> A subarray must satisfy $\max-\min \le k$ while maximizing its XOR. $n \le 4 \times 10^4$ and values lie below $2^{15}$.
>
> A subarray XOR is the XOR of two prefix XORs. For a fixed right end the legal left ends form a $\max-\min$ window, inside which we query the best prefix XOR.
>
> Monotonic deques shrink the window; a binary trie inserts and deletes prefix XORs and greedily takes the opposite bit.
>
> As the right end advances, the window and the trie slide together; each prefix enters and leaves once.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums 与极差上限 k"]) --> A["计算前缀异或数组 prefix 并初始化 01-Trie"]
    A --> B["右端推进并用双单调队列收缩左边界保持 max - min ≤ k"]
    B --> C["同步将划出左界的前缀从 01-Trie 删除计数"]
    C --> D["在合法窗口内的 01-Trie 上贪心走相反位查最大异或"]
    D --> E["将当前 prefix[r+1] 插入 01-Trie"]
    E --> B
    B -->|"遍历完成"| Z(["返回最大合法子数组异或值"])
```

## 代码实现 / Implementation

> 源码：[3845 Maximum Subarray XOR with Bounded Range.js](./3845%20Maximum%20Subarray%20XOR%20with%20Bounded%20Range.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-subarray-xor-with-bounded-range/description/
 */

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var maxXor = function(nums, k) {
  const n = nums.length;
  const prefix = new Int32Array(n + 1);
  for (let i = 0; i < n; i++) {
    prefix[i + 1] = prefix[i] ^ nums[i];
  }
  const cnt = new Int32Array(1 << 16);
  const update = (val, delta) => {
    let u = 1;
    for (let bit = 14; bit >= 0; bit--) {
      u = (u << 1) | ((val >> bit) & 1);
      cnt[u] += delta;
    }
  };
  const query = (val) => {
    let u = 1, res = 0;
    for (let bit = 14; bit >= 0; bit--) {
      const b = (val >> bit) & 1;
      const opp = (u << 1) | (b ^ 1);
      if (cnt[opp] > 0) {
        res |= 1 << bit;
        u = opp;
      } else {
        u = (u << 1) | b;
      }
    }
    return res;
  };

  const maxQ = new Int32Array(n);
  const minQ = new Int32Array(n);
  let maxH = 0, maxT = 0;
  let minH = 0, minT = 0;
  let left = 0, ans = 0;
  update(0, 1);

  for (let right = 0; right < n; right++) {
    const x = nums[right];
    while (maxT > maxH && nums[maxQ[maxT - 1]] <= x) maxT--;
    while (minT > minH && nums[minQ[minT - 1]] >= x) minT--;
    maxQ[maxT++] = right;
    minQ[minT++] = right;
    while (nums[maxQ[maxH]] - nums[minQ[minH]] > k) {
      if (maxQ[maxH] === left) maxH++;
      if (minQ[minH] === left) minH++;
      update(prefix[left], -1);
      left++;
    }
    const cand = query(prefix[right + 1]);
    if (cand > ans) ans = cand;
    update(prefix[right + 1], 1);
  }
  return ans;
};
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3845](https://leetcode.cn/problems/maximum-subarray-xor-with-bounded-range/description/) · [LeetCode #3845](https://leetcode.com/problems/maximum-subarray-xor-with-bounded-range/description/)。
