# [923. 三数之和的多种可能 (3Sum With Multiplicity)](https://leetcode.cn/problems/3sum-with-multiplicity/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`双指针`、`计数`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/3sum-with-multiplicity/description/) · [LeetCode 英文题面](https://leetcode.com/problems/3sum-with-multiplicity/description/) · [源码文件](./923%203Sum%20With%20Multiplicity.js)

## 题目描述

<p>给定一个整数数组<meta charset="UTF-8" />&nbsp;<code>arr</code>&nbsp;，以及一个整数&nbsp;<code>target</code>&nbsp;作为目标值，返回满足 <code>i &lt; j &lt; k</code> 且<meta charset="UTF-8" />&nbsp;<code>arr[i] + arr[j] + arr[k] == target</code>&nbsp;的元组&nbsp;<code>i, j, k</code>&nbsp;的数量。</p>

<p>由于结果会非常大，请返回 <code>10<sup>9</sup>&nbsp;+ 7</code>&nbsp;的模。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>arr = [1,1,2,2,3,3,4,4,5,5], target = 8
<strong>输出：</strong>20
<strong>解释：</strong>
按值枚举(arr[i], arr[j], arr[k])：
(1, 2, 5) 出现 8 次；
(1, 3, 4) 出现 8 次；
(2, 2, 4) 出现 2 次；
(2, 3, 3) 出现 2 次。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>arr = [1,1,2,2,2,2], target = 5
<strong>输出：</strong>12
<strong>解释：</strong>
arr[i] = 1, arr[j] = arr[k] = 2 出现 12 次：
我们从 [1,1] 中选择一个 1，有 2 种情况，
从 [2,2,2,2] 中选出两个 2，有 6 种情况。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>3 &lt;= arr.length &lt;= 3000</code></li>
	<li><code>0 &lt;= arr[i] &lt;= 100</code></li>
	<li><code>0 &lt;= target &lt;= 300</code></li>
</ul>

## 解题思路（中文）

### 方法一：计数 + 枚举

> **思考**
>
> 求三元组之和等于 $\textit{target}$ 的方案数，值域 $[0,100]$， $n\le 3000$。枚举三个下标为立方级，偏紧。先计数，再枚举 $i<j$，第三个数 $c=\textit{target}-a-b$ 必须在 $j$ 之后。
>
> 枚举 $j$ 时先把当前 $b$ 从计数中减掉，再用表 $O(1)$ 取右侧 $c$ 的个数。

我们可以用一个哈希表或者一个长度为 $101$ 的数组 $\textit{cnt}$ 统计数组 $\textit{arr}$ 中每个元素的出现次数。

然后，我们枚举数组 $\textit{arr}$ 中的每个元素 $\textit{arr}[j]$，先将 $\textit{cnt}[\textit{arr}[j]]$ 减一，然后再枚举 $\textit{arr}[j]$ 之前的元素 $\textit{arr}[i]$，计算 $c = \textit{target} - \textit{arr}[i] - \textit{arr}[j]$，如果 $c$ 在 $[0, 100]$ 的范围内，那么答案就加上 $\textit{cnt}[c]$，最后返回答案。

注意，这里的答案可能会超过 ${10}^9 + 7$，所以在每次加法操作后都要取模。

时间复杂度 $O(n^2)$，空间复杂度 $O(C)$。其中 $n$ 为数组 $\textit{arr}$ 的长度，而 $C$ 为数组 $\textit{arr}$ 中元素的最大值，本题中 $C = 100$。

## Solution Explanation (English)

### Solution 1: Counting + Enumeration

> **Thinking**
>
> Count triples summing to $\textit{target}$. Values lie in $[0,100]$ and $n\le 3000$, so a cubic enumeration is tight. Count frequencies, then enumerate $i<j$; the third value $c=\textit{target}-a-b$ must lie after $j$.
>
> Decrement $b$ before looking up $c$, so the counter only represents the suffix, and each lookup is $O(1)$.

We can use a hash table or an array $\textit{cnt}$ of length $101$ to count the occurrence of each element in the array $\textit{arr}$.

Then, we enumerate each element $\textit{arr}[j]$ in the array $\textit{arr}$, first subtract one from $\textit{cnt}[\textit{arr}[j]]$, and then enumerate the elements $\textit{arr}[i]$ before $\textit{arr}[j]$, calculate $c = \textit{target} - \textit{arr}[i] - \textit{arr}[j]$. If $c$ is in the range of $[0, 100]$, then the answer is increased by $\textit{cnt}[c]$, and finally return the answer.

Note that the answer may exceed ${10}^9 + 7$, so take the modulus after each addition operation.

The time complexity is $O(n^2)$, and the space complexity is $O(C)$, where $n$ is the length of the array $\textit{arr}$, and $C$ is the maximum value of the elements in the array $\textit{arr}$, in this problem $C = 100$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 arr 与 target"]) --> A["用计数数组 cnt 统计各数频次"]
    A --> B["外层枚举中间下标 j, 先将 cnt[arr[j]] 减 1"]
    B --> C["内层枚举左侧下标 i (0 ≤ i ≤ j-1)"]
    C --> D["计算所需第三数 c = target - arr[i] - arr[j]"]
    D --> E{"0 ≤ c ≤ 100?"}
    E -->|"是"| F["ans 累加右侧剩余个数 cnt[c] 并取模"]
    E -->|"否"| C
    F --> Z(["枚举结束返回 ans"])
```

## 代码实现 / Implementation

> 源码：[923 3Sum With Multiplicity.js](./923%203Sum%20With%20Multiplicity.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/3sum-with-multiplicity/description/
 */

/**
 * @param {number[]} arr
 * @param {number} target
 * @return {number}
 */
function threeSumMulti(arr, target) {
    const mod = 10 ** 9 + 7;
    const cnt = Array(101).fill(0);
    for (const x of arr){
        ++cnt[x];
    }
    let ans = 0;
    const n = arr.length;
    for(let j = 0; j < n; ++j){
        --cnt[arr[j]];
        for(let i = 0; i < j; ++i){
            const c = target - arr[i] - arr[j];
            if (c >= 0 && c < cnt.length) {
                ans = (ans + cnt[c]) % mod;
            }
        }
    }
    return ans;
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #923](https://leetcode.cn/problems/3sum-with-multiplicity/description/) · [LeetCode #923](https://leetcode.com/problems/3sum-with-multiplicity/description/)。
