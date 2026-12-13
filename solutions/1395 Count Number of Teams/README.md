# [1395. 统计作战单位数 (Count Number of Teams)](https://leetcode.cn/problems/count-number-of-teams/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`树状数组`、`线段树`、`数组`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/count-number-of-teams/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-number-of-teams/description/) · [源码文件](./1395%20Count%20Number%20of%20Teams.js)

## 题目描述

<p>&nbsp;<code>n</code> 名士兵站成一排。每个士兵都有一个 <strong>独一无二</strong> 的评分 <code>rating</code> 。</p>

<p>从中选出 <strong>3</strong> 个士兵组成一个作战单位，规则如下：</p>

<ul>
	<li>从队伍中选出下标分别为 <code>i</code>、<code>j</code>、<code>k</code> 的 3 名士兵，他们的评分分别为 <code>rating[i]</code>、<code>rating[j]</code>、<code>rating[k]</code></li>
	<li>作战单位需满足： <code>rating[i] &lt; rating[j] &lt; rating[k]</code> 或者 <code>rating[i] &gt; rating[j] &gt; rating[k]</code> ，其中&nbsp; <code>0&nbsp;&lt;= i &lt;&nbsp;j &lt;&nbsp;k &lt;&nbsp;n</code></li>
</ul>

<p>请你返回按上述条件组建的作战单位的方案数。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>rating = [2,5,3,4,1]
<strong>输出：</strong>3
<strong>解释：</strong>我们可以组建三个作战单位 (2,3,4)、(5,4,1)、(5,3,1) 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>rating = [2,1,3]
<strong>输出：</strong>0
<strong>解释：</strong>根据题目条件，我们无法组建作战单位。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>rating = [1,2,3,4]
<strong>输出：</strong>4
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == rating.length</code></li>
	<li><code>3 &lt;= n &lt;= 1000</code></li>
	<li><code>1 &lt;= rating[i] &lt;= 10^5</code></li>
	<li><code>rating</code>&nbsp;中的元素都是唯一的</li>
</ul>

## 解题思路（中文）

### 方法一：枚举中间元素

> **思考**
>
> 统计严格递增或递减的三元组。 $n \le 1000$，枚举三个下标为立方级。固定中间士兵 $b$，左边更小个数 $l$ 与右边更大个数 $r$ 的乘积是递增队伍，左边更大与右边更小的乘积是递减队伍。对每个中间位置各扫两侧即可。

我们可以枚举数组 $\textit{rating}$ 中每个元素 $\textit{rating}[i]$ 作为中间元素，然后统计左边比它小的元素的个数 $l$，右边比它大的元素的个数 $r$，那么以该元素为中间元素的作战单位的个数为 $l \times r + (i - l) \times (n - i - 1 - r)$，累加到答案中即可。

时间复杂度 $O(n^2)$，空间复杂度 $O(1)$。其中 $n$ 为数组 $\textit{rating}$ 的长度。

## Solution Explanation (English)

### Solution 1: Enumerate Middle Element

> **Thinking**
>
> Count strictly increasing or decreasing triples. $n \le 1000$ makes a triple loop cubic. Fix the middle rating $b$: $l$ smaller values on the left times $r$ larger on the right are the increasing teams; the complementary counts are the decreasing ones. Two linear scans per midpoint suffice.

We can enumerate each element $\textit{rating}[i]$ in the array $\textit{rating}$ as the middle element, then count the number of elements $l$ that are smaller than it on the left, and the number of elements $r$ that are larger than it on the right. The number of combat units with this element as the middle element is $l \times r + (i - l) \times (n - i - 1 - r)$. We can add this to the answer.

The time complexity is $O(n^2)$, and the space complexity is $O(1)$, where $n$ is the length of the array $\textit{rating}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入评分数组 rating"]) --> A["枚举中间士兵下标 i"]
    A --> B["统计左侧比 rating[i] 小的个数 l 与大的个数 (i - l)"]
    B --> C["统计右侧比 rating[i] 大的个数 r 与小的个数 (n-1-i-r)"]
    C --> D["累加合法三元组数 l*r + (i-l)*(n-1-i-r)"]
    D --> Z(["返回总作战单位数"])
```

## 代码实现 / Implementation

> 源码：[1395 Count Number of Teams.js](./1395%20Count%20Number%20of%20Teams.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-number-of-teams/description/
 */

/**
 * @param {number[]} rating
 * @return {number}
 */
var numTeams = function (rating) {
    const n = rating.length;
    const f = {
        asc: Array.from({ length: n }, () => Array(3).fill(-1)),
        desc: Array.from({ length: n }, () => Array(3).fill(-1)),
    };

    const fn = (i, available, type) => {
        if (!available) {
            return 1;
        }
        if (f[type][i][available] !== -1) {
            return f[type][i][available];
        }

        let ans = 0;
        for (let j = i + 1; j < n; j++) {
            if (rating[j] > rating[i]) {
                if (type === 'asc') {
                    ans += fn(j, available - 1, 'asc');
                }
            } else {
                if (type === 'desc') {
                    ans += fn(j, available - 1, 'desc');
                }
            }
        }
        f[type][i][available] = ans;

        return ans;
    };

    let ans = 0;
    for (let i = 0; i < n; i++) {
        ans += fn(i, 2, 'asc') + fn(i, 2, 'desc');
    }

    return ans;
};
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1395](https://leetcode.cn/problems/count-number-of-teams/description/) · [LeetCode #1395](https://leetcode.com/problems/count-number-of-teams/description/)。
