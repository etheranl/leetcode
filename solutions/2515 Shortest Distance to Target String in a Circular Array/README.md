# [2515. 到目标字符串的最短距离 (Shortest Distance to Target String in a Circular Array)](https://leetcode.cn/problems/shortest-distance-to-target-string-in-a-circular-array/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/shortest-distance-to-target-string-in-a-circular-array/description/) · [LeetCode 英文题面](https://leetcode.com/problems/shortest-distance-to-target-string-in-a-circular-array/description/) | 源码：[JavaScript](./2515%20Shortest%20Distance%20to%20Target%20String%20in%20a%20Circular%20Array.js) · [Go](./2515%20Shortest%20Distance%20to%20Target%20String%20in%20a%20Circular%20Array.go) · [Rust](./2515%20Shortest%20Distance%20to%20Target%20String%20in%20a%20Circular%20Array.rs)

## 题目描述

<p>给你一个下标从 <strong>0</strong> 开始的 <strong>环形</strong> 字符串数组 <code>words</code> 和一个字符串 <code>target</code> 。<strong>环形数组</strong> 意味着数组首尾相连。</p>

<ul>
	<li>形式上， <code>words[i]</code> 的下一个元素是 <code>words[(i + 1) % n]</code> ，而 <code>words[i]</code> 的前一个元素是 <code>words[(i - 1 + n) % n]</code> ，其中 <code>n</code> 是 <code>words</code> 的长度。</li>
</ul>

<p>从 <code>startIndex</code> 开始，你一次可以用 <code>1</code> 步移动到下一个或者前一个单词。</p>

<p>返回到达目标字符串 <code>target</code> 所需的最短距离。如果 <code>words</code> 中不存在字符串 <code>target</code> ，返回 <code>-1</code> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>words = ["hello","i","am","leetcode","hello"], target = "hello", startIndex = 1
<strong>输出：</strong>1
<strong>解释：</strong>从下标 1 开始，可以经由以下步骤到达 "hello" ：
- 向右移动 3 个单位，到达下标 4 。
- 向左移动 2 个单位，到达下标 4 。
- 向右移动 4 个单位，到达下标 0 。
- 向左移动 1 个单位，到达下标 0 。
到达 "hello" 的最短距离是 1 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>words = ["a","b","leetcode"], target = "leetcode", startIndex = 0
<strong>输出：</strong>1
<strong>解释：</strong>从下标 0 开始，可以经由以下步骤到达 "leetcode" ：
- 向右移动 2 个单位，到达下标 2 。
- 向左移动 1 个单位，到达下标 2 。
到达 "leetcode" 的最短距离是 1 。</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>words = ["i","eat","leetcode"], target = "ate", startIndex = 0
<strong>输出：</strong>-1
<strong>解释：</strong>因为 words 中不存在字符串 "ate" ，所以返回 -1 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= words.length &lt;= 100</code></li>
	<li><code>1 &lt;= words[i].length &lt;= 100</code></li>
	<li><code>words[i]</code> 和 <code>target</code> 仅由小写英文字母组成</li>
	<li><code>0 &lt;= startIndex &lt; words.length</code></li>
</ul>

## 解题思路（中文）

### 方法一：一次遍历

> **思考**
>
> 数组首尾相接，求从 $\textit{startIndex}$ 走到某个等于 $\textit{target}$ 的下标的最少步数。双向逐步扩散在 $n\le 100$ 时可行，但每个 $\textit{target}$ 出现位置与起点的环上距离都可闭式求出。
>
> 遍历所有等于 $\textit{target}$ 的下标 $i$，环距为 $\min(|i-\textit{startIndex}|,\,n-|i-\textit{startIndex}|)$，取最小者；若从未出现则返回 $-1$。

我们遍历数组 $\textit{words}$，找到与 $\textit{target}$ 相等的单词，计算其与 $\textit{startIndex}$ 的距离 $t$，则此时的最短距离为 $\min(t, n - t)$，我们只需要不断更新最小值即可。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是数组的长度。

## Solution Explanation (English)

### Solution 1: Single Traversal

> **Thinking**
>
> The array is circular; we want the fewest steps from $\textit{startIndex}$ to an index whose word equals $\textit{target}$. Expanding both ways works for $n\le 100$, but the circular distance to each occurrence has a closed form.
>
> For every index $i$ with $\textit{words}[i]=\textit{target}$, the distance is $\min(|i-\textit{startIndex}|,\,n-|i-\textit{startIndex}|)$. Take the minimum, or $-1$ if $\textit{target}$ never appears.

We traverse the array $\textit{words}$, find the words equal to $\textit{target}$, and compute their distance $t$ from $\textit{startIndex}$. The shortest distance in this case is $\min(t, n - t)$, so we only need to keep updating the minimum value.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入环形数组 words、target、startIndex"]) --> A["初始化最小步数 ans = n"]
    A --> B["遍历下标 i 从 0 到 n - 1"]
    B --> C{"words[i] 等于 target?"}
    C -->|"是"| D["算环距 min(|i - startIndex|, n - |i - startIndex|) 更新 ans"]
    C -->|"否"| B
    D --> B
    B -->|"遍历结束"| E{"ans 是否仍等于 n?"}
    E -->|"是"| F(["未出现 target，返回 -1"])
    E -->|"否"| Z(["返回最短距离 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2515 Shortest Distance to Target String in a Circular Array.js](./2515%20Shortest%20Distance%20to%20Target%20String%20in%20a%20Circular%20Array.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/shortest-distance-to-target-string-in-a-circular-array/description/
 */

/**
 * @param {string[]} words
 * @param {string} target
 * @param {number} startIndex
 * @return {number}
 */
function closestTarget(words, target, startIndex) {
    const n = words.length;
    let ans = n;
    for(let i = 0; i < n; i++){
        if (words[i] === target) {
            const t = Math.abs(i - startIndex);
            ans = Math.min(ans, t, n - t);
        }
    }
    return ans === n ? -1 : ans;
}
```

### Go

> 源码：[2515 Shortest Distance to Target String in a Circular Array.go](./2515%20Shortest%20Distance%20to%20Target%20String%20in%20a%20Circular%20Array.go)

```go
// @desc see:https://leetcode.com/problems/shortest-distance-to-target-string-in-a-circular-array/description/

func closestTarget(words []string, target string, startIndex int) int {
	n := len(words)
	ans := n
	for i, w := range words {
		if w == target {
			t := i - startIndex
			if t < 0 {
				t = -t
			}
			ans = min(ans, t, n-t)
		}
	}
	if ans == n {
		return -1
	}
	return ans
}
```

### Rust

> 源码：[2515 Shortest Distance to Target String in a Circular Array.rs](./2515%20Shortest%20Distance%20to%20Target%20String%20in%20a%20Circular%20Array.rs)

```rust
// @desc see:https://leetcode.com/problems/shortest-distance-to-target-string-in-a-circular-array/description/

impl Solution {
    pub fn closest_target(words: Vec<String>, target: String, start_index: i32) -> i32 {
        let n = words.len() as i32;
        let mut ans = n;
        for (i, w) in words.iter().enumerate() {
            if w == &target {
                let t = (i as i32 - start_index).abs();
                ans = ans.min(t.min(n - t));
            }
        }
        if ans == n {
            -1
        } else {
            ans
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2515](https://leetcode.cn/problems/shortest-distance-to-target-string-in-a-circular-array/description/) · [LeetCode #2515](https://leetcode.com/problems/shortest-distance-to-target-string-in-a-circular-array/description/)。
