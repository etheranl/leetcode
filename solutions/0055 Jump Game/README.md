# [55. 跳跃游戏 (Jump Game)](https://leetcode.cn/problems/jump-game/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/jump-game/description/) · [LeetCode 英文题面](https://leetcode.com/problems/jump-game/description/) | 源码：[JavaScript](./55%20Jump%20Game.js) · [Go](./55%20Jump%20Game.go) · [Rust](./55%20Jump%20Game.rs)

## 题目描述

<p>给你一个非负整数数组&nbsp;<code>nums</code> ，你最初位于数组的 <strong>第一个下标</strong> 。数组中的每个元素代表你在该位置可以跳跃的最大长度。</p>

<p>判断你是否能够到达最后一个下标，如果可以，返回 <code>true</code> ；否则，返回 <code>false</code> 。</p>

<p>&nbsp;</p>

<p><strong>示例&nbsp;1：</strong></p>

<pre>
<strong>输入：</strong>nums = [2,3,1,1,4]
<strong>输出：</strong>true
<strong>解释：</strong>可以先跳 1 步，从下标 0 到达下标 1, 然后再从下标 1 跳 3 步到达最后一个下标。
</pre>

<p><strong>示例&nbsp;2：</strong></p>

<pre>
<strong>输入：</strong>nums = [3,2,1,0,4]
<strong>输出：</strong>false
<strong>解释：</strong>无论怎样，总会到达下标为 3 的位置。但该下标的最大跳跃长度是 0 ， 所以永远不可能到达最后一个下标。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>4</sup></code></li>
	<li><code>0 &lt;= nums[i] &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：贪心

> **思考**
>
> 题目只关心最后一个下标是否可达。从每个位置展开全部跳跃，或用动态规划判断每个下标能否到达，最坏时间均为 $O(n^2)$。 $n \le 10^4$ 偏紧，且不必记下中间每一步如何跳。
>
> 能到达的下标构成一段前缀：维护当前最远可达位置 $mx$，若出现 $i > mx$，则之后均不可达。
>
> 因此从左扫描，用 $i + \textit{nums}[i]$ 更新 $mx$；若能扫完全部下标，终点即可达。

我们用变量 $mx$ 维护当前能够到达的最远下标，初始时 $mx = 0$。

我们从左到右遍历数组，对于遍历到的每个位置 $i$，如果 $mx \lt i$，说明当前位置无法到达，直接返回 `false`。否则，我们可以通过跳跃从位置 $i$ 到达的最远位置为 $i+\textit{nums}[i]$，我们用 $i+\textit{nums}[i]$ 更新 $mx$ 的值，即 $mx = \max(mx, i + \textit{nums}[i])$。

遍历结束，直接返回 `true`。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为数组的长度。

相似题目：

- [45. 跳跃游戏 II](https://github.com/doocs/leetcode/blob/main/solution/0000-0099/0045.Jump%20Game%20II/README.md)
- [1024. 视频拼接](https://github.com/doocs/leetcode/blob/main/solution/1000-1099/1024.Video%20Stitching/README.md)
- [1326. 灌溉花园的最少水龙头数目](https://github.com/doocs/leetcode/blob/main/solution/1300-1399/1326.Minimum%20Number%20of%20Taps%20to%20Open%20to%20Water%20a%20Garden/README.md)

## Solution Explanation (English)

### Solution 1: Greedy

> **Thinking**
>
> The first idea is DFS/BFS over reachable indices, or DP for whether each index is reachable. Correct, but worst-case $O(n^2)$. $n \le 10^4$ is tight, and we only care about the last index, not the path.
>
> The waste is expanding every jump. Reachable indices form a prefix: maintain the farthest reachable $mx$; if some $i > mx$, we are cut off.
>
> So we scan left to right, update $mx$ with $i + \textit{nums}[i]$, and finishing the scan means the end is reachable.

We use a variable $mx$ to maintain the farthest index that can currently be reached, initially $mx = 0$.

We traverse the array from left to right. For each position $i$ we traverse, if $mx < i$, it means that the current position cannot be reached, so we directly return `false`. Otherwise, the farthest position that we can reach by jumping from position $i$ is $i+\textit{nums}[i]$, we use $i+\textit{nums}[i]$ to update the value of $mx$, that is, $mx = \max(mx, i + \textit{nums}[i])$.

At the end of the traversal, we directly return `true`.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array.

Similar problems:

- [45. Jump Game II](https://github.com/doocs/leetcode/blob/main/solution/0000-0099/0045.Jump%20Game%20II/README_EN.md)
- [1024. Video Stitching](https://github.com/doocs/leetcode/blob/main/solution/1000-1099/1024.Video%20Stitching/README_EN.md)
- [1326. Minimum Number of Taps to Open to Water a Garden](https://github.com/doocs/leetcode/blob/main/solution/1300-1399/1326.Minimum%20Number%20of%20Taps%20to%20Open%20to%20Water%20a%20Garden/README_EN.md)

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入跳跃数组 nums"]) --> A["初始化最远可达下标 reach = 0"]
    A --> B["从左向右遍历下标 i"]
    B --> C{"当前下标 i 大于 reach?"}
    C -->|"是"| D(["不可达终点, 返回 false"])
    C -->|"否"| E["更新 reach = max(reach, i + nums[i])"]
    E --> B
    B -->|"扫完全部下标"| Z(["返回 true"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[55 Jump Game.js](./55%20Jump%20Game.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/jump-game/description/
 */

/**
 * @param {number[]} nums
 * @return {boolean}
 */
var canJump = function (nums) {
  let reach = 0;
  for (let i = 0; i < nums.length; i++) {
    if (i > reach) return false;
    reach = Math.max(reach, i + nums[i]);
  }
  return true;
};
```

### Go

> 源码：[55 Jump Game.go](./55%20Jump%20Game.go)

```go
// @desc see:https://leetcode.com/problems/jump-game/description/

func canJump(nums []int) bool {
	mx := 0
	for i, x := range nums {
		if mx < i {
			return false
		}
		mx = max(mx, i+x)
	}
	return true
}
```

### Rust

> 源码：[55 Jump Game.rs](./55%20Jump%20Game.rs)

```rust
// @desc see:https://leetcode.com/problems/jump-game/description/

impl Solution {
    #[allow(dead_code)]
    pub fn can_jump(nums: Vec<i32>) -> bool {
        let n = nums.len();
        let mut mx = 0;

        for i in 0..n {
            if mx < i {
                return false;
            }
            mx = std::cmp::max(mx, i + (nums[i] as usize));
        }

        true
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #55](https://leetcode.cn/problems/jump-game/description/) · [LeetCode #55](https://leetcode.com/problems/jump-game/description/)。
