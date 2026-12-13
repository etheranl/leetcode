# [2511. 最多可以摧毁的敌人城堡数目 (Maximum Enemy Forts That Can Be Captured)](https://leetcode.cn/problems/maximum-enemy-forts-that-can-be-captured/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`双指针`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-enemy-forts-that-can-be-captured/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-enemy-forts-that-can-be-captured/description/) | 源码：[JavaScript](./2511%20Maximum%20Enemy%20Forts%20That%20Can%20Be%20Captured.js) · [Go](./2511%20Maximum%20Enemy%20Forts%20That%20Can%20Be%20Captured.go) · [Rust](./2511%20Maximum%20Enemy%20Forts%20That%20Can%20Be%20Captured.rs)

## 题目描述

<p>给你一个长度为 <code>n</code>&nbsp;，下标从 <strong>0</strong>&nbsp;开始的整数数组&nbsp;<code>forts</code>&nbsp;，表示一些城堡。<code>forts[i]</code> 可以是&nbsp;<code>-1</code>&nbsp;，<code>0</code>&nbsp;或者&nbsp;<code>1</code>&nbsp;，其中：</p>

<ul>
	<li><code>-1</code>&nbsp;表示第&nbsp;<code>i</code>&nbsp;个位置 <strong>没有</strong>&nbsp;城堡。</li>
	<li><code>0</code>&nbsp;表示第&nbsp;<code>i</code>&nbsp;个位置有一个 <strong>敌人</strong>&nbsp;的城堡。</li>
	<li><code>1</code>&nbsp;表示第&nbsp;<code>i</code>&nbsp;个位置有一个你控制的城堡。</li>
</ul>

<p>现在，你需要决定，将你的军队从某个你控制的城堡位置&nbsp;<code>i</code>&nbsp;移动到一个空的位置&nbsp;<code>j</code>&nbsp;，满足：</p>

<ul>
	<li><code>0 &lt;= i, j &lt;= n - 1</code></li>
	<li>军队经过的位置 <strong>只有</strong>&nbsp;敌人的城堡。正式的，对于所有&nbsp;<code>min(i,j) &lt; k &lt; max(i,j)</code>&nbsp;的&nbsp;<code>k</code>&nbsp;，都满足&nbsp;<code>forts[k] == 0</code>&nbsp;。</li>
</ul>

<p>当军队移动时，所有途中经过的敌人城堡都会被 <strong>摧毁</strong> 。</p>

<p>请你返回 <strong>最多</strong>&nbsp;可以摧毁的敌人城堡数目。如果 <strong>无法</strong>&nbsp;移动你的军队，或者没有你控制的城堡，请返回 <code>0</code>&nbsp;。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><b>输入：</b>forts = [1,0,0,-1,0,0,0,0,1]
<b>输出：</b>4
<strong>解释：</strong>
- 将军队从位置 0 移动到位置 3 ，摧毁 2 个敌人城堡，位置分别在 1 和 2 。
- 将军队从位置 8 移动到位置 3 ，摧毁 4 个敌人城堡。
4 是最多可以摧毁的敌人城堡数目，所以我们返回 4 。
</pre>

<p><strong>示例 2：</strong></p>

<pre><b>输入：</b>forts = [0,0,1,-1]
<b>输出：</b>0
<b>解释：</b>由于无法摧毁敌人的城堡，所以返回 0 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= forts.length &lt;= 1000</code></li>
	<li><code>-1 &lt;= forts[i] &lt;= 1</code></li>
</ul>

## 解题思路（中文）

### 方法一：双指针

> **思考**
>
> 一次移动必须从己方城堡出发、穿过一段连续空地、停在敌方城堡，俘虏的是中间的 $0$。 $n\le 1000$，枚举所有起终点即可，但不必对每个 $i$ 都重新向右扫描。
>
> 用指针 $i$ 停在非零格子，再让 $j$ 跳过随后的 $0$ 落到下一非零格。若两端异号，则中间长度 $j-i-1$ 可更新答案，然后把 $i$ 接到 $j$，整段只走一遍。

我们用指针 $i$ 遍历数组 $\textit{forts}$，指针 $j$ 从 $i$ 的下一个位置开始遍历，直到遇到第一个非 $0$ 的位置，即 $\textit{forts}[j] \neq 0$。如果 $\textit{forts}[i] + \textit{forts}[j] = 0$，那么我们可以将军队在 $i$ 和 $j$ 之间移动，摧毁 $j - i - 1$ 个敌人城堡。我们用变量 $\textit{ans}$ 记录最多可以摧毁的敌人城堡数目即可。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为数组 $\textit{forts}$ 的长度。

## Solution Explanation (English)

### Solution 1: Two Pointers

> **Thinking**
>
> A move starts at a friendly fort, crosses a run of empty cells, and stops at an enemy fort; the captured count is the zeros in between. $n\le 1000$ allows enumerating endpoints, but each $i$ need not rescan to the right.
>
> Park $i$ on a nonzero cell and let $j$ skip the following zeros to the next nonzero. Opposite signs mean $j-i-1$ zeros can update the answer; then set $i$ to $j$ so the array is walked once.

We use a pointer $i$ to traverse the array $\textit{forts}$, and a pointer $j$ to start traversing from the next position of $i$ until it encounters the first non-zero position, i.e., $\textit{forts}[j] \neq 0$. If $\textit{forts}[i] + \textit{forts}[j] = 0$, then we can move the army between $i$ and $j$, destroying $j - i - 1$ enemy forts. We use the variable $\textit{ans}$ to record the maximum number of enemy forts that can be destroyed.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array $\textit{forts}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入城堡数组 forts"]) --> A["初始化指针 i = 0 与最大俘虏数 ans = 0"]
    A --> B{"forts[i] 不为 0?"}
    B -->|"否"| C["指针 i 右移一位"]
    B -->|"是"| D["指针 j 从 i+1 起跳过连续空地 0"]
    D --> E{"停在另一非零城堡且 forts[i] + forts[j] = 0?"}
    E -->|"是"| F["更新 ans = max(ans, j - i - 1)"]
    E -->|"否"| G["令 i = j 继续扫描"]
    F --> G
    C --> B
    G -->|"未到末尾"| B
    G -->|"扫描结束"| Z(["返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2511 Maximum Enemy Forts That Can Be Captured.js](./2511%20Maximum%20Enemy%20Forts%20That%20Can%20Be%20Captured.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-enemy-forts-that-can-be-captured/description/
 */

/**
 * @param {number[]} forts
 * @return {number}
 */
function captureForts(forts) {
    const n = forts.length;
    let ans = 0;
    let i = 0;
    while(i < n){
        let j = i + 1;
        if (forts[i] !== 0) {
            while(j < n && forts[j] === 0){
                j++;
            }
            if (j < n && forts[i] + forts[j] === 0) {
                ans = Math.max(ans, j - i - 1);
            }
        }
        i = j;
    }
    return ans;
}
```

### Go

> 源码：[2511 Maximum Enemy Forts That Can Be Captured.go](./2511%20Maximum%20Enemy%20Forts%20That%20Can%20Be%20Captured.go)

```go
// @desc see:https://leetcode.com/problems/maximum-enemy-forts-that-can-be-captured/description/

func captureForts(forts []int) (ans int) {
	n := len(forts)
	i := 0
	for i < n {
		j := i + 1
		if forts[i] != 0 {
			for j < n && forts[j] == 0 {
				j++
			}
			if j < n && forts[i]+forts[j] == 0 {
				ans = max(ans, j-i-1)
			}
		}
		i = j
	}
	return
}
```

### Rust

> 源码：[2511 Maximum Enemy Forts That Can Be Captured.rs](./2511%20Maximum%20Enemy%20Forts%20That%20Can%20Be%20Captured.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-enemy-forts-that-can-be-captured/description/

impl Solution {
    pub fn capture_forts(forts: Vec<i32>) -> i32 {
        let n = forts.len();
        let mut ans = 0;
        let mut i = 0;
        while i < n {
            let mut j = i + 1;
            if forts[i] != 0 {
                while j < n && forts[j] == 0 {
                    j += 1;
                }
                if j < n && forts[i] + forts[j] == 0 {
                    ans = ans.max(j - i - 1);
                }
            }
            i = j;
        }
        ans as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2511](https://leetcode.cn/problems/maximum-enemy-forts-that-can-be-captured/description/) · [LeetCode #2511](https://leetcode.com/problems/maximum-enemy-forts-that-can-be-captured/description/)。
