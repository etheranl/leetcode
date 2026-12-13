# [2379. 得到 K 个黑块的最少涂色次数 (Minimum Recolors to Get K Consecutive Black Blocks)](https://leetcode.cn/problems/minimum-recolors-to-get-k-consecutive-black-blocks/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`字符串`、`滑动窗口`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-recolors-to-get-k-consecutive-black-blocks/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-recolors-to-get-k-consecutive-black-blocks/description/) | 源码：[JavaScript](./2379%20Minimum%20Recolors%20to%20Get%20K%20Consecutive%20Black%20Blocks.js) · [Go](./2379%20Minimum%20Recolors%20to%20Get%20K%20Consecutive%20Black%20Blocks.go) · [Rust](./2379%20Minimum%20Recolors%20to%20Get%20K%20Consecutive%20Black%20Blocks.rs)

## 题目描述

<p>给你一个长度为 <code>n</code>&nbsp;下标从 <strong>0</strong>&nbsp;开始的字符串&nbsp;<code>blocks</code>&nbsp;，<code>blocks[i]</code>&nbsp;要么是&nbsp;<code>'W'</code>&nbsp;要么是&nbsp;<code>'B'</code>&nbsp;，表示第&nbsp;<code>i</code>&nbsp;块的颜色。字符&nbsp;<code>'W'</code> 和&nbsp;<code>'B'</code>&nbsp;分别表示白色和黑色。</p>

<p>给你一个整数&nbsp;<code>k</code>&nbsp;，表示想要&nbsp;<strong>连续</strong>&nbsp;黑色块的数目。</p>

<p>每一次操作中，你可以选择一个白色块将它 <strong>涂成</strong>&nbsp;黑色块。</p>

<p>请你返回至少出现 <strong>一次</strong>&nbsp;连续 <code>k</code>&nbsp;个黑色块的 <strong>最少</strong>&nbsp;操作次数。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<b>输入：</b>blocks = "WBBWWBBWBW", k = 7
<b>输出：</b>3
<strong>解释：</strong>
一种得到 7 个连续黑色块的方法是把第 0 ，3 和 4 个块涂成黑色。
得到 blocks = "BBBBBBBWBW" 。
可以证明无法用少于 3 次操作得到 7 个连续的黑块。
所以我们返回 3 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<b>输入：</b>blocks = "WBWBBBW", k = 2
<b>输出：</b>0
<strong>解释：</strong>
不需要任何操作，因为已经有 2 个连续的黑块。
所以我们返回 0 。
</pre>

<p>&nbsp;</p>

<p><b>提示：</b></p>

<ul>
	<li><code>n == blocks.length</code></li>
	<li><code>1 &lt;= n &lt;= 100</code></li>
	<li><code>blocks[i]</code>&nbsp;要么是&nbsp;<code>'W'</code>&nbsp;，要么是&nbsp;<code>'B'</code> 。</li>
	<li><code>1 &lt;= k &lt;= n</code></li>
</ul>

## 解题思路（中文）

### 方法一：滑动窗口

> **思考**
>
> 把某一段长 $k$ 的窗口染成全黑，代价等于其中白块个数。扫描所有窗口即可，不必搜索染色方案。
>
> 先统计前 $k$ 个白块，再滑窗加减两端，维护白块数的最小值。

我们观察发现，题目实际上求的是一个 $k$ 大小的滑动窗口中白色块的最小数量。

因此，我们只需要遍历字符串 $\textit{blocks}$，用一个变量 $\textit{cnt}$ 统计当前窗口中白色块的数量，然后用一个变量 $\textit{ans}$ 维护最小值即可。

遍历结束后即可得到答案。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为字符串 $\textit{blocks}$ 的长度。

## Solution Explanation (English)

### Solution 1: Sliding Window

> **Thinking**
>
> Painting a window of length $k$ all black costs its number of whites. We only need every window, not a search over colorings.
>
> Count whites in the first $k$ cells, then slide, adding and removing the ends, and keep the minimum.

We observe that what the problem actually asks for is the minimum number of white blocks in a sliding window of size $k$.

Therefore, we only need to traverse the string $\textit{blocks}$, use a variable $\textit{cnt}$ to count the number of white blocks in the current window, and then use a variable $\textit{ans}$ to maintain the minimum value.

After the traversal ends, we can get the answer.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the string $\textit{blocks}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入黑白串 blocks 与长度 k"]) --> A["统计前 k 个字符中白块 W 的数量 cnt"]
    A --> B["初始化最少涂色次数 ans = cnt"]
    B --> C["窗口右移, 右端 i 从 k 遍历到末尾"]
    C --> D["加上新入窗 blocks[i] 的白块, 减去出窗 blocks[i-k] 的白块"]
    D --> E["更新 ans = min(ans, cnt)"]
    E -->|"窗口未到头"| C
    E -->|"滑窗结束"| Z(["返回最少涂色次数 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2379 Minimum Recolors to Get K Consecutive Black Blocks.js](./2379%20Minimum%20Recolors%20to%20Get%20K%20Consecutive%20Black%20Blocks.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-recolors-to-get-k-consecutive-black-blocks/description/
 */

/**
 * @param {string} blocks
 * @param {number} k
 * @return {number}
 */
function minimumRecolors(blocks, k) {
    let cnt = 0;
    for(let i = 0; i < k; ++i){
        cnt += blocks[i] === 'W' ? 1 : 0;
    }
    let ans = cnt;
    for(let i = k; i < blocks.length; ++i){
        cnt += blocks[i] === 'W' ? 1 : 0;
        cnt -= blocks[i - k] === 'W' ? 1 : 0;
        ans = Math.min(ans, cnt);
    }
    return ans;
}
```

### Go

> 源码：[2379 Minimum Recolors to Get K Consecutive Black Blocks.go](./2379%20Minimum%20Recolors%20to%20Get%20K%20Consecutive%20Black%20Blocks.go)

```go
// @desc see:https://leetcode.com/problems/minimum-recolors-to-get-k-consecutive-black-blocks/description/

func minimumRecolors(blocks string, k int) int {
	cnt := strings.Count(blocks[:k], "W")
	ans := cnt
	for i := k; i < len(blocks); i++ {
		if blocks[i] == 'W' {
			cnt++
		}
		if blocks[i-k] == 'W' {
			cnt--
		}
		if ans > cnt {
			ans = cnt
		}
	}
	return ans
}
```

### Rust

> 源码：[2379 Minimum Recolors to Get K Consecutive Black Blocks.rs](./2379%20Minimum%20Recolors%20to%20Get%20K%20Consecutive%20Black%20Blocks.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-recolors-to-get-k-consecutive-black-blocks/description/

impl Solution {
    pub fn minimum_recolors(blocks: String, k: i32) -> i32 {
        let k = k as usize;
        let s = blocks.as_bytes();
        let n = s.len();
        let mut count = 0;
        for i in 0..k {
            if s[i] == b'B' {
                count += 1;
            }
        }
        let mut ans = k - count;
        for i in k..n {
            if s[i - k] == b'B' {
                count -= 1;
            }
            if s[i] == b'B' {
                count += 1;
            }
            ans = ans.min(k - count);
        }
        ans as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2379](https://leetcode.cn/problems/minimum-recolors-to-get-k-consecutive-black-blocks/description/) · [LeetCode #2379](https://leetcode.com/problems/minimum-recolors-to-get-k-consecutive-black-blocks/description/)。
