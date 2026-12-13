# [2899. 上一个遍历的整数 (Last Visited Integers)](https://leetcode.cn/problems/last-visited-integers/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`模拟`
>
> [力扣中文题面](https://leetcode.cn/problems/last-visited-integers/description/) · [LeetCode 英文题面](https://leetcode.com/problems/last-visited-integers/description/) | 源码：[JavaScript](./2899%20Last%20Visited%20Integers.js) · [Go](./2899%20Last%20Visited%20Integers.go) · [Rust](./2899%20Last%20Visited%20Integers.rs)

## 题目描述

<p>给你一个整数数组&nbsp;<code>nums</code>&nbsp;，其中&nbsp;<code>nums[i]</code>&nbsp;要么是一个正整数，要么是&nbsp;<code>-1</code>&nbsp;。我们需要为每个 <code>-1</code> 找到相应的正整数，我们称之为最后访问的整数。</p>

<p>为了达到这个目标，定义两个空数组：<code>seen</code>&nbsp;和&nbsp;<code>ans</code>。</p>

<p>从数组&nbsp;<code>nums</code>&nbsp;的头部开始遍历。</p>

<ul>
	<li>如果遇到正整数，把它添加到&nbsp;<code>seen</code>&nbsp;的&nbsp;<strong>头部</strong>。</li>
	<li>如果遇到 <code>-1</code>，则设 <code>k</code> 是到目前为止看到的 <strong>连续</strong> <code>-1</code> 的数目(包括当前 <code>-1</code>)，
	<ul>
		<li>如果&nbsp;<code>k</code>&nbsp;小于等于&nbsp;<code>seen</code>&nbsp;的长度，把&nbsp;<code>seen</code>&nbsp;的第&nbsp;<code>k</code>&nbsp;个元素添加到&nbsp;<code>ans</code>。</li>
		<li>如果&nbsp;<code>k</code>&nbsp;严格大于&nbsp;<code>seen</code>&nbsp;的长度，把&nbsp;<code>-1</code>&nbsp;添加到&nbsp;<code>ans</code>。</li>
	</ul>
	</li>
</ul>

<p>请你返回数组&nbsp;<code>ans</code>。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<b>输入：</b>nums = [1,2,-1,-1,-1]
<b>输出：</b>[2,1,-1]
<b>解释：</b> 开始时 seen = [] 且 ans = []。
1.处理 nums[0]：nums 中的第一个元素是 1。我们将其放在 seen 的前面。现在，seen == [1]。
2.处理 nums[1]：下一个元素是 2。我们将其放在 seen 的前面。现在，seen == [2, 1]。
3.处理 nums[2]：下一个元素是 -1。这是 -1 的第一次出现，所以 k == 1。我们找到 seen 中的第一个元素，把 2 添加到 ans。现在，ans == [2]。
4.处理 nums[3]：又一个 -1。这是 -1 的第二次出现，所以 k == 2。seen 中的第二个元素是 1，所以我们把 1 添加到 ans。现在，ans == [2, 1]。
5.处理 nums[4]：又一个 -1。第三次出现，让 k = 3。然而，seen 中只有两个元素（[2, 1]）。因为 k 比 seen 中的元素数量更大，我们把 -1 添加到 ans。最终，ans == [2, 1, -1]。
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<b>输入：</b>nums = [1,-1,2,-1,-1]
<b>输出：</b>[1,2,1]
<strong>解释：</strong> 开始时 seen = [] 且 ans = []。
1.处理 nums[0]：nums 中的第一个元素是 1。我们将其放在 seen 的前面。现在，seen == [1]。
2.处理 nums[1]：下一个元素是 -1。这是 -1 的第一次出现，所以 k == 1。我们找到 seen 中的第一个元素，即 1。把 1 添加到 ans。现在，ans == [1]。
3.处理 nums[2]：下一个元素是 2。我们将其放在 seen 的前面。现在，seen == [2, 1]。
4.处理 nums[3]：下一个元素是 -1。这个 -1 与 第一个 -1 不连续，因为中间有个 2。因此，k 重置为 1。seen 中的第一个元素是 2，所以我们把 2 添加到 ans。现在，ans == [1, 2]。
5.处理 nums[4]：又一个 -1。它与前一个 -1 相邻，所以 k == 2。seen 中的第 2 个元素是 1。把 1 添加到 ans。最终，ans == [1, 2, 1]。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 100</code></li>
	<li><code>nums[i] == -1</code>&nbsp;或&nbsp;<code>1 &lt;= nums[i]&nbsp;&lt;= 100</code></li>
</ul>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 正整数按出现顺序记入 $\textit{seen}$，连续的 $-1$ 表示取倒数第 $k$ 个已见表值。扫描时维护连续 $-1$ 的计数 $k$，遇正数则清零并追加；若 $k$ 超过 $\textit{seen}$ 长度则记 $-1$。

我们直接根据题意模拟即可。

定义一个数组 $\textit{seen}$ 来存储我们看到的正整数，定义一个数组 $\textit{ans}$ 来存储答案。我们还需要一个变量 $k$ 来记录连续出现的 $-1$ 的数量。

我们遍历数组 $\textit{nums}$：

- 如果当前元素 $x = -1$，我们将 $k$ 加 1。如果 $k$ 大于 $\textit{seen}$ 的长度，我们在 $\textit{ans}$ 中添加 $-1$；否则，我们在 $\textit{ans}$ 中添加 $\textit{seen}$ 的倒数第 $k$ 个元素。
- 如果当前元素 $x$ 是一个正整数，我们将 $k$ 重置为 0，并将 $x$ 添加到 $\textit{seen}$ 的末尾。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 是数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> Positive integers append to $\textit{seen}$; a run of $-1$s means the $k$-th last seen value. A counter $k$ grows on $-1$ and resets on a positive number; if $k$ exceeds the length of $\textit{seen}$, the answer is $-1$.

We directly simulate according to the problem description.

Define an array $\textit{seen}$ to store the positive integers we have encountered, and an array $\textit{ans}$ to store the answer. We also need a variable $k$ to record the number of consecutive $-1$s.

We traverse the array $\textit{nums}$:

- If the current element $x = -1$, we increment $k$ by 1. If $k$ is greater than the length of $\textit{seen}$, we append $-1$ to $\textit{ans}$; otherwise, we append the $k$-th element from the end of $\textit{seen}$ to $\textit{ans}$.
- If the current element $x$ is a positive integer, we reset $k$ to 0 and append $x$ to the end of $\textit{seen}$.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["初始化 seen, ans 与连续计数 k=0"]
    A --> B["遍历元素 x"]
    B --> C{"x == -1?"}
    C -->|"否"| D["清零 k=0 并将 x 存入 seen"]
    C -->|"是"| E{"k 加 1 后大于 seen 长度?"}
    E -->|"是"| F["ans 追加 -1"]
    E -->|"否"| G["ans 追加倒数第 k 项 seen.at(-k)"]
    D --> B
    F --> B
    G --> B
    B -->|"遍历结束"| Z(["返回结果数组 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2899 Last Visited Integers.js](./2899%20Last%20Visited%20Integers.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/last-visited-integers/description/
 */

/**
 * @param {number[]} nums
 * @return {number[]}
 */
function lastVisitedIntegers(nums) {
    const seen = [];
    const ans = [];
    let k = 0;
    for (const x of nums){
        if (x === -1) {
            if (++k > seen.length) {
                ans.push(-1);
            } else {
                ans.push(seen.at(-k));
            }
        } else {
            k = 0;
            seen.push(x);
        }
    }
    return ans;
}
```

### Go

> 源码：[2899 Last Visited Integers.go](./2899%20Last%20Visited%20Integers.go)

```go
// @desc see:https://leetcode.com/problems/last-visited-integers/description/

func lastVisitedIntegers(nums []int) []int {
	seen := []int{}
	ans := []int{}
	k := 0

	for _, x := range nums {
		if x == -1 {
			k++
			if k > len(seen) {
				ans = append(ans, -1)
			} else {
				ans = append(ans, seen[len(seen)-k])
			}
		} else {
			k = 0
			seen = append(seen, x)
		}
	}

	return ans
}
```

### Rust

> 源码：[2899 Last Visited Integers.rs](./2899%20Last%20Visited%20Integers.rs)

```rust
// @desc see:https://leetcode.com/problems/last-visited-integers/description/

impl Solution {
    pub fn last_visited_integers(nums: Vec<i32>) -> Vec<i32> {
        let mut seen: Vec<i32> = Vec::new();
        let mut ans: Vec<i32> = Vec::new();
        let mut k: i32 = 0;

        for x in nums {
            if x == -1 {
                k += 1;
                if k as usize > seen.len() {
                    ans.push(-1);
                } else {
                    ans.push(seen[seen.len() - k as usize]);
                }
            } else {
                k = 0;
                seen.push(x);
            }
        }

        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2899](https://leetcode.cn/problems/last-visited-integers/description/) · [LeetCode #2899](https://leetcode.com/problems/last-visited-integers/description/)。
