# [2498. 青蛙过河 II (Frog Jump II)](https://leetcode.cn/problems/frog-jump-ii/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`二分查找`
>
> [力扣中文题面](https://leetcode.cn/problems/frog-jump-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/frog-jump-ii/description/) | 源码：[JavaScript](./2498%20Frog%20Jump%20II.js) · [Go](./2498%20Frog%20Jump%20II.go) · [Rust](./2498%20Frog%20Jump%20II.rs)

## 题目描述

<p>给你一个下标从 <strong>0</strong>&nbsp;开始的整数数组&nbsp;<code>stones</code>&nbsp;，数组中的元素&nbsp;<strong>严格递增</strong>&nbsp;，表示一条河中石头的位置。</p>

<p>一只青蛙一开始在第一块石头上，它想到达最后一块石头，然后回到第一块石头。同时每块石头 <strong>至多</strong> 到达 <strong>一次。</strong></p>

<p>一次跳跃的 <strong>长度</strong>&nbsp;是青蛙跳跃前和跳跃后所在两块石头之间的距离。</p>

<ul>
	<li>更正式的，如果青蛙从&nbsp;<code>stones[i]</code>&nbsp;跳到&nbsp;<code>stones[j]</code>&nbsp;，跳跃的长度为&nbsp;<code>|stones[i] - stones[j]|</code>&nbsp;。</li>
</ul>

<p>一条路径的 <b>代价</b>&nbsp;是这条路径里的&nbsp;<b>最大跳跃长度</b>&nbsp;。</p>

<p>请你返回这只青蛙的 <strong>最小代价</strong>&nbsp;。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img alt="" src="https://fastly.jsdelivr.net/gh/doocs/leetcode@main/solution/2400-2499/2498.Frog%20Jump%20II/images/2498_ex0.png" style="width: 500px; height: 190px;" /></p>

<pre>
<b>输入：</b>stones = [0,2,5,6,7]
<b>输出：</b>5
<b>解释：</b>上图展示了一条最优路径。
这条路径的代价是 5 ，是这条路径中的最大跳跃长度。
无法得到一条代价小于 5 的路径，我们返回 5 。
</pre>

<p><strong>示例 2：</strong></p>

<p><img alt="" src="https://fastly.jsdelivr.net/gh/doocs/leetcode@main/solution/2400-2499/2498.Frog%20Jump%20II/images/2498_ex1.png" style="width: 500px; height: 190px;" /></p>

<pre>
<b>输入：</b>stones = [0,3,9]
<b>输出：</b>9
<b>解释：</b>
青蛙可以直接跳到最后一块石头，然后跳回第一块石头。
在这条路径中，每次跳跃长度都是 9 。所以路径代价是 max(9, 9) = 9 。
这是可行路径中的最小代价。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= stones.length &lt;= 10<sup>5</sup></code></li>
	<li><code>0 &lt;= stones[i] &lt;= 10<sup>9</sup></code></li>
	<li><code>stones[0] == 0</code></li>
	<li><code>stones</code>&nbsp;中的元素严格递增。</li>
</ul>

## 解题思路（中文）

### 方法一：脑筋急转弯

> **思考**
>
> 去程与回程必须访问所有石块且方向各一次，最小化最大跳距。 $n \le 10^5$，最优是间隔跳：去程走偶数下标，回程走奇数（或反之），最大跨度即相邻隔一块的距离，还要计入第一步 $\textit{stones}[1]-\textit{stones}[0]$。

要使得跳跃过程中的每一步的最大跳跃长度最小，我们应该将跳跃过程切分成尽可能多的连续的步骤。通过观察，间隔跳跃可以获取最优解。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为数组 $\textit{stones}$ 的长度。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> The frog must visit every stone forth and back, minimizing the longest jump. At $n\le 10^5$, the optimum is to skip one stone each time: even indices one way, odd the other. The longest span is a gap of two steps, including the first $\textit{stones}[1]-\textit{stones}[0]$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入递增石头坐标 stones"]) --> A["初始化最大跳跃距离 ans = stones[1] - stones[0]"]
    A --> B["采用奇偶下标间隔跳跃策略遍历 i 从 2 到 n-1"]
    B --> C["计算间隔跨度 stones[i] - stones[i-2] 并更新 ans"]
    C -->|"继续遍历"| B
    B -->|"遍历结束"| Z(["返回最小化的最大跳跃距离 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2498 Frog Jump II.js](./2498%20Frog%20Jump%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/frog-jump-ii/description/
 */

/**
 * @param {number[]} stones
 * @return {number}
 */
var maxJump = function(stones) {
  let result = stones[1];
  for (let i = 2; i < stones.length; i++) {
    result = Math.max(result, stones[i] - stones[i - 2]);
  }
  return result;
};
```

### Go

> 源码：[2498 Frog Jump II.go](./2498%20Frog%20Jump%20II.go)

```go
// @desc see:https://leetcode.com/problems/frog-jump-ii/description/

func maxJump(stones []int) int {
	ans := stones[1] - stones[0]
	for i := 2; i < len(stones); i++ {
		ans = max(ans, stones[i]-stones[i-2])
	}
	return ans
}
```

### Rust

> 源码：[2498 Frog Jump II.rs](./2498%20Frog%20Jump%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/frog-jump-ii/description/

impl Solution {
    pub fn max_jump(stones: Vec<i32>) -> i32 {
        let mut iter = stones.iter().copied();
        let mut prev_forward = iter.next().unwrap();
        let mut prev_backward = prev_forward;
        let mut result = 0;

        while let Some(forward) = iter.next() {
            result = result.max(forward - prev_forward);
            prev_forward = forward;

            if let Some(backward) = iter.next() {
                result = result.max(backward - prev_backward);
                prev_backward = backward;
            } else {
                break;
            }
        }

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2498](https://leetcode.cn/problems/frog-jump-ii/description/) · [LeetCode #2498](https://leetcode.com/problems/frog-jump-ii/description/)。
