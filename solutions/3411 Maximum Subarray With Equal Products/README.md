# [3411. 最长乘积等价子数组 (Maximum Subarray With Equal Products)](https://leetcode.cn/problems/maximum-subarray-with-equal-products/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`数学`、`枚举`、`数论`、`滑动窗口`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-subarray-with-equal-products/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-subarray-with-equal-products/description/) · [源码文件](./3411%20Maximum%20Subarray%20With%20Equal%20Products.js)

## 题目描述

<p>给你一个由&nbsp;<strong>正整数&nbsp;</strong>组成的数组 <code>nums</code>。</p>

<p>如果一个数组 <code>arr</code> 满足 <code>prod(arr) == lcm(arr) * gcd(arr)</code>，则称其为&nbsp;<strong>乘积等价数组&nbsp;</strong>，其中：</p>

<ul>
	<li><code>prod(arr)</code> 表示 <code>arr</code> 中所有元素的乘积。</li>
	<li><code>gcd(arr)</code> 表示 <code>arr</code> 中所有元素的最大公因数 (<span data-keyword="gcd-function">GCD</span>)。</li>
	<li><code>lcm(arr)</code> 表示 <code>arr</code> 中所有元素的最小公倍数 (<span data-keyword="lcm-function">LCM</span>)。</li>
</ul>

<p>返回数组 <code>nums</code> 的&nbsp;<strong>最长</strong> <strong>乘积等价 <span data-keyword="subarray-nonempty">子数组</span>&nbsp;</strong>的长度。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,2,1,2,1,1,1]</span></p>

<p><strong>输出：</strong> <span class="example-io">5</span></p>

<p><strong>解释：</strong>&nbsp;</p>

<p>最长的乘积等价子数组是 <code>[1, 2, 1, 1, 1]</code>，其中&nbsp;<code>prod([1, 2, 1, 1, 1]) = 2</code>，&nbsp;<code>gcd([1, 2, 1, 1, 1]) = 1</code>，以及&nbsp;<code>lcm([1, 2, 1, 1, 1]) = 2</code>。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [2,3,4,5,6]</span></p>

<p><strong>输出：</strong> <span class="example-io">3</span></p>

<p><strong>解释：</strong>&nbsp;</p>

<p>最长的乘积等价子数组是 <code>[3, 4, 5]</code>。</p>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,2,3,1,4,5,1]</span></p>

<p><strong>输出：</strong> <span class="example-io">5</span></p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= nums.length &lt;= 100</code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10</code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 乘积等于最大公约数与最小公倍数之积，是对子数组的一个代数条件。 $n\le 100$ 且元素 $\le 10$，枚举全体子数组并维护乘积、GCD、LCM 即可。
>
> 乘积增长很快，超过「全体 LCM 再乘最大值」这一上界后，再向右延伸不可能再满足等式，应当截断。
>
> 因此固定左端 $i$，向右累乘并更新 $g$、 $l$，当 $p=g\cdot l$ 时用长度更新答案；当 $p$ 过大时跳出内层循环。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> The product equaling $\gcd\cdot\textit{lcm}$ is an algebraic test on a subarray. With $n\le 100$ and values $\le 10$, we can enumerate every subarray while maintaining product, GCD, and LCM.
>
> The product grows quickly. Once it exceeds $\textit{lcm}(\textit{nums})\cdot\max(\textit{nums})$, a longer suffix cannot satisfy the identity, so the inner loop should stop.
>
> We fix the left end $i$, extend rightward updating $p$, $g$, and $l$, record the length when $p=g\cdot l$, and break when $p$ is already too large.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入正整数数组 nums"]) --> A["计算全数组最大值与 LCM 之积得上界 maxP"]
    A --> B["外层枚举子数组左端 i"]
    B --> C["向右扩展 j，维护乘积 p、最大公约数 g 与 l"]
    C --> D{"乘积 p 超过上界 maxP?"}
    D -->|"是"| B
    D -->|"否"| E{"p 是否等于 g × l?"}
    E -->|"是"| F["更新最大子数组长度 ans"]
    E -->|"否"| C
    F --> Z(["返回最长乘积等价子数组长度"])
```

## 代码实现 / Implementation

> 源码：[3411 Maximum Subarray With Equal Products.js](./3411%20Maximum%20Subarray%20With%20Equal%20Products.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-subarray-with-equal-products/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
var maxLength = function (nums) {
    const gcd = (a, b) => (b ? gcd(b, a % b) : a);
    const lcm = (a, b) => (a / gcd(a, b)) * b;
    let mx = 0,
        ml = 1;
    for (const x of nums) {
        mx = Math.max(mx, x);
        ml = lcm(ml, x);
    }
    const maxP = ml * mx;
    const n = nums.length;
    let ans = 0;
    for (let i = 0; i < n; ++i) {
        let p = 1,
            g = 0,
            l = 1;
        for (let j = i; j < n; ++j) {
            p *= nums[j];
            g = gcd(g, nums[j]);
            l = lcm(l, nums[j]);
            if (p === g * l) {
                ans = Math.max(ans, j - i + 1);
            }
            if (p > maxP) {
                break;
            }
        }
    }
    return ans;
};
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3411](https://leetcode.cn/problems/maximum-subarray-with-equal-products/description/) · [LeetCode #3411](https://leetcode.com/problems/maximum-subarray-with-equal-products/description/)。
