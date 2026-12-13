# [1207. 独一无二的出现次数 (Unique Number of Occurrences)](https://leetcode.cn/problems/unique-number-of-occurrences/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`
>
> [力扣中文题面](https://leetcode.cn/problems/unique-number-of-occurrences/description/) · [LeetCode 英文题面](https://leetcode.com/problems/unique-number-of-occurrences/description/) · [源码文件](./1207%20Unique%20Number%20of%20Occurrences.js)

## 题目描述

<p>给你一个整数数组&nbsp;<code>arr</code>，如果每个数的出现次数都是独一无二的，就返回&nbsp;<code>true</code>；否则返回 <code>false</code>。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>arr = [1,2,2,1,1,3]
<strong>输出：</strong>true
<strong>解释：</strong>在该数组中，1 出现了 3 次，2 出现了 2 次，3 只出现了 1 次。没有两个数的出现次数相同。</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>arr = [1,2]
<strong>输出：</strong>false
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>arr = [-3,0,1,-3,1,1,1,-3,10,0]
<strong>输出：</strong>true
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= arr.length&nbsp;&lt;= 1000</code></li>
	<li><code>-1000 &lt;= arr[i] &lt;= 1000</code></li>
</ul>

## 解题思路（中文）

### 方法一：哈希表

> **思考**
>
> $n \le 1000$，统计每个值的出现次数后检查这些次数是否互不相同即可。哈希表一次遍历得到频次，再将频次放入集合：集合大小等于不同数值的个数，当且仅当每个频次只出现一次。

我们用哈希表 $\textit{cnt}$ 统计数组 $\textit{arr}$ 中每个数的出现次数，然后用哈希表 $\textit{vis}$ 统计出现次数的种类，最后判断 $\textit{cnt}$ 和 $\textit{vis}$ 的大小是否相等即可。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为数组 $\textit{arr}$ 的长度。

## Solution Explanation (English)

### Solution 1: Hash Table

> **Thinking**
>
> With $n \le 1000$ it suffices to count each value and test that those frequencies are unique. One pass builds the counts; a set of the frequencies has the same size as the number of distinct values iff every frequency appears once.

We use a hash table $\textit{cnt}$ to count the frequency of each number in the array $\textit{arr}$, and then use another hash table $\textit{vis}$ to count the types of frequencies. Finally, we check whether the sizes of $\textit{cnt}$ and $\textit{vis}$ are equal.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{arr}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入整数数组 arr"]) --> A["遍历数组用哈希表 cnt 统计频次"]
    A --> B["将 cnt 所有频次值存入集合 vis"]
    B --> C{"cnt 大小等于 vis 大小?"}
    C -->|"是"| D(["返回 true"])
    C -->|"否"| E(["返回 false"])
```

## 代码实现 / Implementation

> 源码：[1207 Unique Number of Occurrences.js](./1207%20Unique%20Number%20of%20Occurrences.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/unique-number-of-occurrences/description/
 */

/**
 * @param {number[]} arr
 * @return {boolean}
 */
function uniqueOccurrences(arr) {
    const cnt = new Map();
    for (const x of arr){
        cnt.set(x, (cnt.get(x) || 0) + 1);
    }
    return cnt.size === new Set(cnt.values()).size;
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1207](https://leetcode.cn/problems/unique-number-of-occurrences/description/) · [LeetCode #1207](https://leetcode.com/problems/unique-number-of-occurrences/description/)。
