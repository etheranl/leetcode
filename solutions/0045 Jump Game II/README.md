# [45. 跳跃游戏 II (Jump Game II)](https://leetcode.cn/problems/jump-game-ii/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/jump-game-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/jump-game-ii/description/) | 源码：[JavaScript](./45%20Jump%20Game%20II.js) · [Go](./45%20Jump%20Game%20II.go) · [Rust](./45%20Jump%20Game%20II.rs)

## 题目描述

<p>给定一个长度为 <code>n</code> 的 <strong>0 索引</strong>整数数组 <code>nums</code>。初始位置在下标 0。</p>

<p>每个元素 <code>nums[i]</code> 表示从索引 <code>i</code> 向后跳转的最大长度。换句话说，如果你在索引&nbsp;<code>i</code>&nbsp;处，你可以跳转到任意 <code>(i + j)</code> 处：</p>

<ul>
	<li><code>0 &lt;= j &lt;= nums[i]</code>&nbsp;且</li>
	<li><code>i + j &lt; n</code></li>
</ul>

<p>返回到达&nbsp;<code>n - 1</code>&nbsp;的最小跳跃次数。测试用例保证可以到达 <code>n - 1</code>。</p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<pre>
<strong>输入:</strong> nums = [2,3,1,1,4]
<strong>输出:</strong> 2
<strong>解释:</strong> 跳到最后一个位置的最小跳跃数是 <code>2</code>。
&nbsp;    从下标为 0 跳到下标为 1 的位置，跳&nbsp;<code>1</code>&nbsp;步，然后跳&nbsp;<code>3</code>&nbsp;步到达数组的最后一个位置。
</pre>

<p><strong>示例 2:</strong></p>

<pre>
<strong>输入:</strong> nums = [2,3,0,1,4]
<strong>输出:</strong> 2
</pre>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>4</sup></code></li>
	<li><code>0 &lt;= nums[i] &lt;= 1000</code></li>
	<li>题目保证可以到达&nbsp;<code>n - 1</code></li>
</ul>

## 解题思路（中文）

### 方法一：贪心

> **思考**
>
> 若令 $f[i]$ 为到达下标 $i$ 的最少跳跃次数，再从每个 $i$ 去更新其一步可达的区间，最坏时间 $O(n^2)$。 $n \le 10^4$，且题目保证可达终点，我们只需终点的最少次数，不必为每个下标都算出精确步数。
>
> 第 $k$ 步能覆盖的位置构成一段连续区间，该段内能探到的最远位置，就是第 $k+1$ 步的覆盖右端。维护「当前这一跳的边界」即可按层扩展。
>
> 因此线性扫描时记录下一跳能到的最远位置；走到当前边界就不得不跳一次，并把边界更新为该最远位置。按层贪心等价于 BFS，却不必使用队列。

我们可以用变量 $mx$ 记录当前位置能够到达的最远位置，用变量 $\textit{last}$ 记录上一次跳跃到的位置，用变量 $\textit{ans}$ 记录跳跃的次数。

接下来，我们遍历 $[0,..n - 2]$ 的每一个位置 $i$，对于每一个位置 $i$，我们可以通过 $i + \textit{nums}[i]$ 计算出当前位置能够到达的最远位置，我们用 $mx$ 来记录这个最远位置，即 $mx = \max(mx, i + \textit{nums}[i])$。接下来，判断当前位置是否到达了上一次跳跃的边界，即 $i = \textit{last}$，如果到达了，那么我们就需要进行一次跳跃，将 $\textit{last}$ 更新为 $mx$，并且将跳跃次数 $\textit{ans}$ 增加 $1$。

最后，我们返回跳跃的次数 $\textit{ans}$ 即可。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是数组的长度。

相似题目：

- [55. 跳跃游戏](https://github.com/doocs/leetcode/blob/main/solution/0000-0099/0055.Jump%20Game/README.md)
- [1024. 视频拼接](https://github.com/doocs/leetcode/blob/main/solution/1000-1099/1024.Video%20Stitching/README.md)
- [1326. 灌溉花园的最少水龙头数目](https://github.com/doocs/leetcode/blob/main/solution/1300-1399/1326.Minimum%20Number%20of%20Taps%20to%20Open%20to%20Water%20a%20Garden/README.md)

## Solution Explanation (English)

### Solution 1: Greedy Algorithm

> **Thinking**
>
> The first idea is DP: $f[i]$ is the fewest jumps to $i$, and from $i$ we relax $i+1..i+\textit{nums}[i]$. Correct, worst-case $O(n^2)$. $n \le 10^4$ may pass, but we only need the end, not a value at every index.
>
> The bottleneck is maintaining exact min jumps per position. Jump $k$ covers a contiguous range; the farthest we can see inside it is the right end of jump $k+1$.
>
> Scan once, tracking this jump's boundary and the farthest the next jump can reach. Hitting the boundary forces a jump. That is BFS by layers without a queue.

We can use a variable $mx$ to record the farthest position that can be reached from the current position, a variable $\textit{last}$ to record the position of the last jump, and a variable $\textit{ans}$ to record the number of jumps.

Next, we traverse each position $i$ in $[0,..n - 2]$. For each position $i$, we can calculate the farthest position that can be reached from the current position through $i + \textit{nums}[i]$. We use $mx$ to record this farthest position, that is, $mx = \max(mx, i + \textit{nums}[i])$. Then, we check whether the current position has reached the boundary of the last jump, that is, $i = \textit{last}$. If it has reached, then we need to make a jump, update $\textit{last}$ to $mx$, and increase the number of jumps $\textit{ans}$ by $1$.

Finally, we return the number of jumps $\textit{ans}$.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array.

Similar problems:

- [55. Jump Game](https://github.com/doocs/leetcode/blob/main/solution/0000-0099/0055.Jump%20Game/README_EN.md)
- [1024. Video Stitching](https://github.com/doocs/leetcode/blob/main/solution/1000-1099/1024.Video%20Stitching/README_EN.md)
- [1326. Minimum Number of Taps to Open to Water a Garden](https://github.com/doocs/leetcode/blob/main/solution/1300-1399/1326.Minimum%20Number%20of%20Taps%20to%20Open%20to%20Water%20a%20Garden/README_EN.md)

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["初始化 jumps = 0, end = 0, farthest = 0"]
    A --> B["遍历下标 i 从 0 到 n - 2"]
    B --> C["更新最远覆盖 farthest = max(farthest, i + nums[i])"]
    C --> D{"到达当前跳边界 i = end?"}
    D -->|"是"| E["jumps++ 并推进边界 end = farthest"]
    D -->|"否"| B
    E --> B
    B -->|"循环结束"| Z(["返回最少跳跃次数 jumps"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[45 Jump Game II.js](./45%20Jump%20Game%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/jump-game-ii/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
var jump = function (nums) {
  let jumps = 0, end = 0, farthest = 0;
  for (let i = 0; i < nums.length - 1; i++) {
    farthest = Math.max(farthest, i + nums[i]);
    if (i === end) {
      jumps++;
      end = farthest;
    }
  }
  return jumps;
};
```

### Go

> 源码：[45 Jump Game II.go](./45%20Jump%20Game%20II.go)

```go
// @desc see:https://leetcode.com/problems/jump-game-ii/description/

func jump(nums []int) (ans int) {
	mx, last := 0, 0
	for i, x := range nums[:len(nums)-1] {
		mx = max(mx, i+x)
		if last == i {
			ans++
			last = mx
		}
	}
	return
}
```

### Rust

> 源码：[45 Jump Game II.rs](./45%20Jump%20Game%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/jump-game-ii/description/

impl Solution {
    pub fn jump(nums: Vec<i32>) -> i32 {
        let mut ans = 0;
        let mut mx = 0;
        let mut last = 0;
        for i in 0..(nums.len() - 1) {
            mx = mx.max(i as i32 + nums[i]);
            if last == i as i32 {
                ans += 1;
                last = mx;
            }
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #45](https://leetcode.cn/problems/jump-game-ii/description/) · [LeetCode #45](https://leetcode.com/problems/jump-game-ii/description/)。
