# [3985. 回文子数组求和 (Palindromic Subarray Sum)](https://leetcode.cn/problems/palindromic-subarray-sum/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`二分查找`、`前缀和`、`哈希函数`
>
> [力扣中文题面](https://leetcode.cn/problems/palindromic-subarray-sum/description/) · [LeetCode 英文题面](https://leetcode.com/problems/palindromic-subarray-sum/description/) · [源码文件](./3985%20Palindromic%20Subarray%20Sum.js)

## 题目描述

<p>给你一个整数数组 <code>nums</code>。</p>

<p>你的任务是找出 <code>nums</code> 中一个&nbsp;<strong>回文</strong><strong>子数组&nbsp;</strong>的<strong>&nbsp;最大</strong>&nbsp;元素和。</p>

<p>返回这样的子数组的&nbsp;<strong>最大</strong>&nbsp;元素和。</p>

<p><strong>子数组&nbsp;</strong>是数组中一个连续的<b>&nbsp;非空&nbsp;</b>元素序列。</p>

<p>如果一个<strong>&nbsp;子数组</strong>&nbsp;正着读和反着读都相同，则称其为<strong>&nbsp;回文&nbsp;</strong>。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [10,10]</span></p>

<p><strong>输出：</strong> <span class="example-io">20</span></p>

<p><strong>解释：</strong></p>

<p>整个数组 <code>[10,10]</code> 是回文子数组。因此，最大元素和为 <code>10 + 10 = 20</code>。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,2,3,2,1,5,6]</span></p>

<p><strong>输出：</strong> <span class="example-io">9</span></p>

<p><strong>解释：</strong></p>

<p>连续子数组 <code>[1,2,3,2,1]</code> 是回文子数组。它的元素和为 <code>1 + 2 + 3 + 2 + 1 = 9</code>，并且这是最大元素和。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [7,1,2,1,7,3,4,3,4]</span></p>

<p><strong>输出：</strong> <span class="example-io">18</span></p>

<p><strong>解释：</strong></p>

<p>连续子数组 <code>[7,1,2,1,7]</code> 是回文子数组。它的元素和为 <code>7 + 1 + 2 + 1 + 7 = 18</code>，并且这是最大元素和。</p>
</div>

<p><strong class="example">示例 4：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,2,3,4,5]</span></p>

<p><strong>输出：</strong> <span class="example-io">5</span></p>

<p><strong>解释：</strong></p>

<p>不存在长度大于 1 的回文子数组。数组中的最大元素是 5，因此答案为 5。</p>
</div>

<p><strong class="example">示例 5：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1000]</span></p>

<p><strong>输出：</strong> <span class="example-io">1000</span></p>

<p><strong>解释：</strong></p>

<p>只包含一个元素的子数组也是回文子数组。因此，答案为 1000。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> $n\le 10^5$，枚举回文中心再扩展是 $O(n^2)$，在数值很大时也可能过慢。回文子数组要么是单点（答案至少为 $\max\textit{nums}$），要么由中心向两侧相等扩展。
>
> 若元素值重复度不高，中心扩展的实际量可能可接受；否则需要把相等关系哈希或用回文自动机。仓库中该题尚无实现代码，思考止于「中心扩展累加和，并与单点最大值取较大」。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> $n\le 10^5$, so expanding every palindrome center is $O(n^2)$ and may be slow. Every palindromic subarray is either a singleton (so the answer is at least $\max\textit{nums}$) or an expansion of equal neighbors around a center.
>
> If values do not repeat too often, center expansion may still run; otherwise equality must be hashed or handled by a palindromic automaton. This directory has no implemented solution yet; the walkthrough stops at center expansion versus the singleton maximum.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["预处理前缀和数组并插入分隔符运行 Manacher"]
    A --> B["求得以每个对称中心的最长回文半径"]
    B --> C["统计各中心向外扩张形成的全部回文子数组区间"]
    C --> D["结合前缀和与贡献计数累加全部回文和"]
    D --> Z(["返回全部回文子数组总和"])
```

## 代码实现 / Implementation

> 源码：[3985 Palindromic Subarray Sum.js](./3985%20Palindromic%20Subarray%20Sum.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/palindromic-subarray-sum/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
var getSum = function(nums) {
    const n = nums.length;
    const prefix = new Float64Array(n + 1);
    const T = new Int32Array(2 * n + 3);
    T[0] = -1;
    T[1] = -2;
    for (let i = 0; i < n; i++) {
        prefix[i + 1] = prefix[i] + nums[i];
        T[2 * i + 2] = nums[i];
        T[2 * i + 3] = -2;
    }
    T[2 * n + 2] = -3;

    const m = T.length;
    const P = new Int32Array(m);
    let C = 0;
    let R = 0;
    let ans = 0;
    for (let i = 1; i < m - 1; i++) {
        if (R > i) {
            const mirror = 2 * C - i;
            P[i] = R - i < P[mirror] ? R - i : P[mirror];
        }
        while (T[i + 1 + P[i]] === T[i - 1 - P[i]]) {
            P[i]++;
        }
        if (i + P[i] > R) {
            C = i;
            R = i + P[i];
        }
        const s = prefix[(i + P[i]) >> 1] - prefix[(i - P[i]) >> 1];
        if (s > ans) ans = s;
    }
    return ans;
};
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 算法思路与实现参考自 [kamyu104/LeetCode-Solutions](https://github.com/kamyu104/LeetCode-Solutions)。
- 题目来源：[力扣中文 #3985](https://leetcode.cn/problems/palindromic-subarray-sum/description/) · [LeetCode #3985](https://leetcode.com/problems/palindromic-subarray-sum/description/)。
