# [1823. 找出游戏的获胜者 (Find the Winner of the Circular Game)](https://leetcode.cn/problems/find-the-winner-of-the-circular-game/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`递归`、`队列`、`数组`、`数学`、`模拟`
>
> [力扣中文题面](https://leetcode.cn/problems/find-the-winner-of-the-circular-game/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-the-winner-of-the-circular-game/description/) | 源码：[JavaScript](./1823%20Find%20the%20Winner%20of%20the%20Circular%20Game.js) · [Go](./1823%20Find%20the%20Winner%20of%20the%20Circular%20Game.go) · [Rust](./1823%20Find%20the%20Winner%20of%20the%20Circular%20Game.rs)

## 题目描述

<p>共有 <code>n</code> 名小伙伴一起做游戏。小伙伴们围成一圈，按 <strong>顺时针顺序</strong> 从 <code>1</code> 到 <code>n</code> 编号。确切地说，从第 <code>i</code> 名小伙伴顺时针移动一位会到达第 <code>(i+1)</code> 名小伙伴的位置，其中 <code>1 &lt;= i &lt; n</code> ，从第 <code>n</code> 名小伙伴顺时针移动一位会回到第 <code>1</code> 名小伙伴的位置。</p>

<p>游戏遵循如下规则：</p>

<ol>
	<li>从第 <code>1</code> 名小伙伴所在位置 <strong>开始</strong> 。</li>
	<li>沿着顺时针方向数 <code>k</code> 名小伙伴，计数时需要 <strong>包含</strong> 起始时的那位小伙伴。逐个绕圈进行计数，一些小伙伴可能会被数过不止一次。</li>
	<li>你数到的最后一名小伙伴需要离开圈子，并视作输掉游戏。</li>
	<li>如果圈子中仍然有不止一名小伙伴，从刚刚输掉的小伙伴的 <strong>顺时针下一位</strong> 小伙伴 <strong>开始</strong>，回到步骤 <code>2</code> 继续执行。</li>
	<li>否则，圈子中最后一名小伙伴赢得游戏。</li>
</ol>

<p>给你参与游戏的小伙伴总数 <code>n</code> ，和一个整数 <code>k</code> ，返回游戏的获胜者。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>
<img alt="" src="./images/ic234-q2-ex11.png" style="width: 500px; height: 345px;" />
<pre>
<strong>输入：</strong>n = 5, k = 2
<strong>输出：</strong>3
<strong>解释：</strong>游戏运行步骤如下：
1) 从小伙伴 1 开始。
2) 顺时针数 2 名小伙伴，也就是小伙伴 1 和 2 。
3) 小伙伴 2 离开圈子。下一次从小伙伴 3 开始。
4) 顺时针数 2 名小伙伴，也就是小伙伴 3 和 4 。
5) 小伙伴 4 离开圈子。下一次从小伙伴 5 开始。
6) 顺时针数 2 名小伙伴，也就是小伙伴 5 和 1 。
7) 小伙伴 1 离开圈子。下一次从小伙伴 3 开始。
8) 顺时针数 2 名小伙伴，也就是小伙伴 3 和 5 。
9) 小伙伴 5 离开圈子。只剩下小伙伴 3 。所以小伙伴 3 是游戏的获胜者。</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>n = 6, k = 5
<strong>输出：</strong>1
<strong>解释：</strong>小伙伴离开圈子的顺序：5、4、6、2、3 。小伙伴 1 是游戏的获胜者。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= k &lt;= n &lt;= 500</code></li>
</ul>

<p>&nbsp;</p>

<p><strong>进阶：</strong>你能否使用线性时间复杂度和常数空间复杂度解决此问题？</p>

## 解题思路（中文）

### 方法一

> **思考**
>
> $n$ 个人围成一圈，每次数 $k$ 个淘汰一人，求最后剩下的编号。 $n\le 500$，直接模拟链表或队列可以通过，但每次数 $k$ 步的朴素实现偏慢，也未利用递推结构。
>
> 第 $n$ 轮的赢家可由 $n-1$ 人时的赢家推出：在剩下 $n-1$ 人的编号上加 $k$ 再对 $n$ 取模（模 $0$ 视为 $n$）。边界 $n=1$ 时答案为 $1$。按此递推或递归即可 $O(n)$ 求得。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> $n$ people stand in a circle and every $k$-th person is eliminated. $n\le 500$, so a list simulation would pass, but counting $k$ steps naively does not use the recurrence.
>
> The winner among $n$ people is the winner among $n-1$ people shifted by $k$ modulo $n$ (treating $0$ as $n$). The base case $n=1$ is person $1$. The recurrence solves the game in $O(n)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 n 与 k"]) --> A{"n = 1?"}
    A -->|"是"| B(["返回 1"])
    A -->|"否"| C["递归求 f(n - 1, k)"]
    C --> D["计算 ans = (k + f(n - 1, k)) % n"]
    D --> E{"ans = 0?"}
    E -->|"是"| F(["返回 n"])
    E -->|"否"| Z(["返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1823 Find the Winner of the Circular Game.js](./1823%20Find%20the%20Winner%20of%20the%20Circular%20Game.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-the-winner-of-the-circular-game/description/
 */

/**
 * @param {number} n
 * @param {number} k
 * @return {number}
 */
var findTheWinner = function (n, k) {
    if (n === 1) {
        return 1;
    }
    const ans = (k + findTheWinner(n - 1, k)) % n;
    return ans ? ans : n;
};
```

### Go

> 源码：[1823 Find the Winner of the Circular Game.go](./1823%20Find%20the%20Winner%20of%20the%20Circular%20Game.go)

```go
// @desc see:https://leetcode.com/problems/find-the-winner-of-the-circular-game/description/

func findTheWinner(n int, k int) int {
	if n == 1 {
		return 1
	}
	ans := (findTheWinner(n-1, k) + k) % n
	if ans == 0 {
		return n
	}
	return ans
}
```

### Rust

> 源码：[1823 Find the Winner of the Circular Game.rs](./1823%20Find%20the%20Winner%20of%20the%20Circular%20Game.rs)

```rust
// @desc see:https://leetcode.com/problems/find-the-winner-of-the-circular-game/description/

impl Solution {
    pub fn find_the_winner(n: i32, k: i32) -> i32 {
        if n == 1 {
            return 1;
        }
        let mut ans = (k + Solution::find_the_winner(n - 1, k)) % n;
        return if ans == 0 { n } else { ans };
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1823](https://leetcode.cn/problems/find-the-winner-of-the-circular-game/description/) · [LeetCode #1823](https://leetcode.com/problems/find-the-winner-of-the-circular-game/description/)。
