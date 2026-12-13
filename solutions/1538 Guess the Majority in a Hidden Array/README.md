# [1538. 找出隐藏数组中出现次数最多的元素 (Guess the Majority in a Hidden Array) 🔒](https://leetcode.cn/problems/guess-the-majority-in-a-hidden-array/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`数学`、`交互`、`摩尔投票算法`
>
> [力扣中文题面](https://leetcode.cn/problems/guess-the-majority-in-a-hidden-array/description/) · [LeetCode 英文题面](https://leetcode.com/problems/guess-the-majority-in-a-hidden-array/description/) · [源码文件](./1538%20Guess%20the%20Majority%20in%20a%20Hidden%20Array.js)

## 题目描述

<p>给定一个整数数组&nbsp;<code>nums</code>，且&nbsp;<code>nums</code>&nbsp;中的所有整数都为 <strong>0</strong> 或 <strong>1</strong>。你不能直接访问这个数组，你需要使用&nbsp;API <code>ArrayReader</code>&nbsp;，该 API 含有下列成员函数：</p>

<ul>
	<li><code>int query(int a, int b, int c, int d)</code>：其中&nbsp;<code>0 &lt;= a &lt; b &lt; c &lt; d&nbsp;&lt;&nbsp;ArrayReader.length()</code>&nbsp;。此函数查询以这四个参数为下标的元素并返回：
    <ul>
    	<li><strong>4 </strong>: 当这四个元素相同（0 或 1）时。</li>
    	<li><strong>2</strong>&nbsp;: 当其中三个元素的值等于 0 且一个元素等于 1 时，或当其中三个元素的值等于 1&nbsp;且一个元素等于 0&nbsp;时。</li>
    	<li><strong>0&nbsp;</strong>: 当其中两个元素等于 0 且两个元素等于 1 时。</li>
    </ul>
    </li>
    <li><code>int length()</code>：返回数组的长度。</li>

</ul>

<p>你可以调用&nbsp;<code>query()</code>&nbsp;最多&nbsp;<strong>2 * n 次</strong>，其中 n 等于&nbsp;<code>ArrayReader.length()</code>。</p>

<p>返回&nbsp;<code>nums</code>&nbsp;中出现次数最多的值的<strong>任意</strong>索引，若所有的值出现次数均相同，返回&nbsp;-1。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入:</strong> nums = [0,0,1,0,1,1,1,1]
<strong>输出:</strong> 5
<strong>解释:</strong> API 的调用情况如下：
reader.length() // 返回 8，因为隐藏数组中有 8 个元素。
reader.query(0,1,2,3) // 返回 2，查询元素 nums[0], nums[1], nums[2], nums[3] 间的比较。
// 三个元素等于 0 且一个元素等于 1 或出现相反情况。
reader.query(4,5,6,7) // 返回 4，因为 nums[4], nums[5], nums[6], nums[7] 有相同值。
我们可以推断，最常出现的值在最后 4 个元素中。
索引 2, 4, 6, 7 也是正确答案。
</pre>

<p><strong>示例 2:</strong></p>

<pre>
<strong>输入:</strong> nums = [0,0,1,1,0]
<strong>输出:</strong> 0
</pre>

<p><strong>示例 3:</strong></p>

<pre>
<strong>输入:</strong> nums = [1,0,1,0,1,0,1,0]
<strong>输出:</strong> -1
</pre>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>5 &lt;= nums.length&nbsp;&lt;= 10<sup>5</sup></code></li>
	<li><code>0 &lt;= nums[i] &lt;= 1</code></li>
</ul>

<p>&nbsp;</p>

<p><strong>进阶：</strong>要找到出现次数最多的元素，需要至少调用&nbsp;<code>query()</code>&nbsp;多少次？</p>

## 解题思路（中文）

### 方法一：脑筋急转弯

> **思考**
>
> 隐藏数组只含 $0/1$，每次查询四个互异下标返回其中多数情况的编码，要找出多数值的一个下标，查询次数还受限制。不能读出全部元素。
>
> 以 $\textit{query}(0,1,2,3)$ 为基准 $x$。对 $i\ge 4$，若 $\textit{query}(0,1,2,i)=x$，则 $i$ 与 $3$ 同类，否则与 $3$ 异类。再用三次查询把 $0,1,2$ 分别与 $3$ 比较。较大的一类即多数；两类相等则返回 $-1$。除下标 $3$ 外，异类下标记在 $k$ 中以便输出。

我们先调用 `reader.query(0, 1, 2, 3)`，将得到的结果记为 $x$。

接下来，我们从下标 $4$ 开始遍历，每次调用 `reader.query(0, 1, 2, i)`，如果结果与 $x$ 相同，我们就将 $a$ 的值加一，否则将 $b$ 的值加一，同时将 $k$ 的值更新为 $i$。

然后，我们还需要判断下标 $0, 1, 2$ 与下标 $3$ 的元素是否相同，如果相同，我们将 $a$ 的值加一，否则将 $b$ 的值加一，同时将 $k$ 的值更新为对应的下标。

最后，如果 $a=b$，说明数组中 $0$ 和 $1$ 的个数相同，我们返回 $-1$；否则，如果 $a \gt b$，返回 $3$，否则返回 $k$。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是数组的长度。

## Solution Explanation (English)

### Solution 1: Brainteaser

> **Thinking**
>
> The hidden array is bits; a query on four distinct indices returns a code for how many zeros versus ones they contain. We must return an index of the majority value with a tight query budget, so we cannot read the array.
>
> Let $x=\textit{query}(0,1,2,3)$. For each $i\ge 4$, $\textit{query}(0,1,2,i)=x$ means $i$ matches index $3$; otherwise it does not. Three further queries compare $0,1,2$ with $3$. The larger class is the majority; a tie returns $-1$. Besides index $3$, a dissenting index is remembered in $k$ for the answer.

We first call `reader.query(0, 1, 2, 3)` and record the result as $x$.

Next, we iterate from index $4$ onwards. Each time we call `reader.query(0, 1, 2, i)`, if the result is the same as $x$, we increment $a$ by one; otherwise, we increment $b$ by one and update $k$ to $i$.

Then, we need to check whether the elements at indices $0, 1, 2$ are the same as the element at index $3$. If they are the same, we increment $a$ by one; otherwise, we increment $b$ by one and update $k$ to the corresponding index.

Finally, if $a = b$, it means the number of $0$s and $1$s in the array are equal, so we return $-1$; otherwise, if $a > b$, we return $3$, otherwise we return $k$.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入交互数组 reader 与长度 n"]) --> A["基准查询 x = query(0, 1, 2, 3)，设同组 a = 1, 异组 b = 0"]
    A --> B["循环 i = 4..n-1 查 query(0, 1, 2, i) 与 x 比较归入 a 或 b"]
    B --> C["用 query(0, 1, 2, 4) 基准分别探测下标 0, 1, 2 与 3 的同异归类"]
    C --> D{"比较人数 a 与 b?"}
    D -->|"a == b"| E(["平局返回 -1"])
    D -->|"a 大于 b"| F(["返回下标 3"])
    D -->|"b 大于 a"| Z(["返回记录的异组下标 k"])
```

## 代码实现 / Implementation

> 源码：[1538 Guess the Majority in a Hidden Array.js](./1538%20Guess%20the%20Majority%20in%20a%20Hidden%20Array.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/guess-the-majority-in-a-hidden-array/description/
 */

function guessMajority(reader) {
    const n = reader.length();
    const x = reader.query(0, 1, 2, 3);
    let a = 1;
    let b = 0;
    let k = 0;
    for(let i = 4; i < n; ++i){
        if (reader.query(0, 1, 2, i) === x) {
            ++a;
        } else {
            ++b;
            k = i;
        }
    }
    const y = reader.query(0, 1, 2, 4);
    if (reader.query(1, 2, 3, 4) === y) {
        ++a;
    } else {
        ++b;
        k = 0;
    }
    if (reader.query(0, 2, 3, 4) === y) {
        ++a;
    } else {
        ++b;
        k = 1;
    }
    if (reader.query(0, 1, 3, 4) === y) {
        ++a;
    } else {
        ++b;
        k = 2;
    }
    if (a === b) {
        return -1;
    }
    return a > b ? 3 : k;
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1538](https://leetcode.cn/problems/guess-the-majority-in-a-hidden-array/description/) · [LeetCode #1538](https://leetcode.com/problems/guess-the-majority-in-a-hidden-array/description/)。
