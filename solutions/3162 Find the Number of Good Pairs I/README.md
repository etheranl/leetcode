# [3162. 优质数对的总数 I (Find the Number of Good Pairs I)](https://leetcode.cn/problems/find-the-number-of-good-pairs-i/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`
>
> [力扣中文题面](https://leetcode.cn/problems/find-the-number-of-good-pairs-i/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-the-number-of-good-pairs-i/description/) · [源码文件](./3162%20Find%20the%20Number%20of%20Good%20Pairs%20I.js)

## 题目描述

<p>给你两个整数数组 <code>nums1</code> 和 <code>nums2</code>，长度分别为 <code>n</code> 和 <code>m</code>。同时给你一个<strong>正整数</strong> <code>k</code>。</p>

<p>如果 <code>nums1[i]</code> 可以除尽&nbsp;<code>nums2[j] * k</code>，则称数对 <code>(i, j)</code> 为 <strong>优质数对</strong>（<code>0 &lt;= i &lt;= n - 1</code>, <code>0 &lt;= j &lt;= m - 1</code>）。</p>

<p>返回<strong> 优质数对 </strong>的总数。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">nums1 = [1,3,4], nums2 = [1,3,4], k = 1</span></p>

<p><strong>输出：</strong><span class="example-io">5</span></p>

<p><strong>解释：</strong></p>

<p>5个优质数对分别是 <code>(0, 0)</code>, <code>(1, 0)</code>, <code>(1, 1)</code>, <code>(2, 0)</code>, 和 <code>(2, 2)</code>。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">nums1 = [1,2,4,12], nums2 = [2,4], k = 3</span></p>

<p><strong>输出：</strong><span class="example-io">2</span></p>

<p><strong>解释：</strong></p>

<p>2个优质数对分别是 <code>(3, 0)</code> 和 <code>(3, 1)</code>。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n, m &lt;= 50</code></li>
	<li><code>1 &lt;= nums1[i], nums2[j] &lt;= 50</code></li>
	<li><code>1 &lt;= k &lt;= 50</code></li>
</ul>

## 解题思路（中文）

### 方法一：暴力枚举

> **思考**
>
> 数对满足 $\textit{nums1}[i]$ 能被 $\textit{nums2}[j]\cdot k$ 整除。两数组长度至多 $50$，双重枚举即可。
>
> 不必预处理倍数。对每对 $(x,y)$ 判断 $x\bmod(y\cdot k)=0$。
>
> 一层生成器求和即答案，时间为 $O(mn)$。

我们直接枚举所有的数位 $(x, y)$，判断是否满足 $x \bmod (y \times k) = 0$，如果满足则答案加一。

枚举结束后，返回答案即可。

时间复杂度 $O(mn)$，空间复杂度 $O(1)$。其中 $m$ 和 $n$ 分别是数组 $\textit{nums1}$ 和 $\textit{nums2}$ 的长度。

## Solution Explanation (English)

### Solution 1: Brute Force Enumeration

> **Thinking**
>
> A pair is good when $\textit{nums1}[i]$ is divisible by $\textit{nums2}[j]\cdot k$. Both lengths are at most $50$, so a double loop is fine.
>
> No sieve is required. Test $x\bmod(y\cdot k)=0$ for every pair.
>
> Sum the predicate over the product of the two arrays in $O(mn)$.

We directly enumerate all digit pairs $(x, y)$ and check whether $x \bmod (y \times k) = 0$. If it satisfies the condition, increment the answer by one.

After the enumeration is complete, return the answer.

The time complexity is $O(mn)$, and the space complexity is $O(1)$, where $m$ and $n$ are the lengths of arrays $\textit{nums1}$ and $\textit{nums2}$, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums1, nums2, k"]) --> A["初始化计数 ans = 0"]
    A --> B["外层枚举 nums1 中元素 x"]
    B --> C["内层枚举 nums2 中元素 y"]
    C --> D{"x % (y * k) = 0?"}
    D -->|"是"| E["ans 自增 1"]
    D -->|"否"| C
    E --> C
    C --> Z(["枚举结束返回 ans"])
```

## 代码实现 / Implementation

> 源码：[3162 Find the Number of Good Pairs I.js](./3162%20Find%20the%20Number%20of%20Good%20Pairs%20I.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-the-number-of-good-pairs-i/description/
 */

/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @param {number} k
 * @return {number}
 */
function numberOfPairs(nums1, nums2, k) {
    let ans = 0;
    for (const x of nums1){
        for (const y of nums2){
            if (x % (y * k) === 0) {
                ++ans;
            }
        }
    }
    return ans;
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3162](https://leetcode.cn/problems/find-the-number-of-good-pairs-i/description/) · [LeetCode #3162](https://leetcode.com/problems/find-the-number-of-good-pairs-i/description/)。
