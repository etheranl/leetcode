# [3681. 子序列最大 XOR 值 (Maximum XOR of Subsequences)](https://leetcode.cn/problems/maximum-xor-of-subsequences/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`贪心`、`位运算`、`数组`、`数学`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-xor-of-subsequences/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-xor-of-subsequences/description/) · [源码文件](./3681%20Maximum%20XOR%20of%20Subsequences.js)

## 题目描述

<p>给你一个长度为 <code>n</code> 的整数数组 <code>nums</code>，其中每个元素都是非负整数。</p>

<p>选择 <strong>两个</strong> 子序列 <code>nums</code>（它们可以为空并且&nbsp;<strong>允许</strong><strong>重叠</strong>），每个子序列保留原始元素的顺序，并且定义：</p>

<ul>
	<li><code>X</code> 是第一个子序列中所有元素的按位 XOR。</li>
	<li><code>Y</code> 是第二个子序列中所有元素的按位 XOR。</li>
</ul>

<p>返回 <strong>最大</strong> 的 <code>X XOR Y</code> 值。</p>

<p><strong>子序列</strong> 是通过删除某些或不删除任何元素，而不改变剩余元素的顺序，从另一个数组派生出的数组。</p>

<p><strong>注意：</strong>一个&nbsp;<strong>空&nbsp;</strong>子序列的 XOR 为 0。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,2,3]</span></p>

<p><strong>输出：</strong> <span class="example-io">3</span></p>

<p><strong>解释：</strong></p>

<p>选择子序列：</p>

<ul>
	<li>第一个子序列 <code>[2]</code>，其 XOR 为 2。</li>
	<li>第二个子序列 <code>[2,3]</code>，其 XOR 为 1。</li>
</ul>

<p>然后，两个子序列的 XOR 为 <code>2 XOR 1 = 3</code>。</p>

<p>这是从任何两个子序列中可以得到的最大 XOR 值。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [5,2]</span></p>

<p><strong>输出：</strong> <span class="example-io">7</span></p>

<p><strong>解释：</strong></p>

<p>选择子序列：</p>

<ul>
	<li>第一个子序列 <code>[5]</code>，其 XOR 为 5。</li>
	<li>第二个子序列 <code>[2]</code>，其 XOR 为 2。</li>
</ul>

<p>然后，两个子序列的 XOR 为 <code>5 XOR 2 = 7</code>。</p>

<p>这是从任何两个子序列中可以得到的最大 XOR 值。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>0 &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 子序列的异或即子集异或（顺序无关）。最大子集异或由线性基给出： $n\le 10^5$ 时插入每个数，再从高位贪心。
>
> 从高位到低位，若当前位还能使答案变大则异或上该位的基。空子集为 $0$，至少可选最大的单元素，故结果非负。
>
> 每位至多保留一个基向量，插入与查询均为 $O(\log A)$。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> A subsequence XOR is a subset XOR. The maximum is given by a linear basis: insert every value, then greedy from the high bit. $n\le 10^5$ is fine.
>
> From the high bit downward, XOR the basis vector in when it enlarges the answer. The empty subset is $0$ and a singleton is available, so the result is nonnegative.
>
> Each bit keeps at most one basis vector; insert and query are $O(\log A)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["初始化 31 位异或线性基 basis[30..0]"]
    A --> B["遍历元素 x 从高位到低位插入线性基"]
    B --> C["初始化 ans = 0"]
    C --> D["从第 30 位到第 0 位贪心尝试异或 basis[i]"]
    D --> E{"ans XOR basis[i] 大于 ans?"}
    E -->|"是"| F["更新 ans = ans XOR basis[i]"]
    E -->|"否"| Z(["低位继续, 结束后返回 ans"])
    F --> Z
```

## 代码实现 / Implementation

> 源码：[3681 Maximum XOR of Subsequences.js](./3681%20Maximum%20XOR%20of%20Subsequences.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-xor-of-subsequences/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
var maxXorSubsequences = function(nums) {
    const basis = new Int32Array(31);
    for (let x of nums) {
        for (let i = 30; i >= 0; i--) {
            if (!((x >> i) & 1)) continue;
            if (basis[i] === 0) {
                basis[i] = x;
                break;
            }
            x ^= basis[i];
        }
    }
    let ans = 0;
    for (let i = 30; i >= 0; i--) {
        if ((ans ^ basis[i]) > ans) ans ^= basis[i];
    }
    return ans;
};
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 算法思路与实现参考自 [kamyu104/LeetCode-Solutions](https://github.com/kamyu104/LeetCode-Solutions)。
- 题目来源：[力扣中文 #3681](https://leetcode.cn/problems/maximum-xor-of-subsequences/description/) · [LeetCode #3681](https://leetcode.com/problems/maximum-xor-of-subsequences/description/)。
