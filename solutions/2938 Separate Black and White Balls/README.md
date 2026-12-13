# [2938. 区分黑球与白球 (Separate Black and White Balls)](https://leetcode.cn/problems/separate-black-and-white-balls/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`双指针`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/separate-black-and-white-balls/description/) · [LeetCode 英文题面](https://leetcode.com/problems/separate-black-and-white-balls/description/) | 源码：[JavaScript](./2938%20Separate%20Black%20and%20White%20Balls.js) · [Go](./2938%20Separate%20Black%20and%20White%20Balls.go) · [Rust](./2938%20Separate%20Black%20and%20White%20Balls.rs)

## 题目描述

<p>桌子上有 <code>n</code> 个球，每个球的颜色不是黑色，就是白色。</p>

<p>给你一个长度为 <code>n</code> 、下标从 <strong>0</strong> 开始的二进制字符串 <code>s</code>，其中 <code>1</code> 和 <code>0</code> 分别代表黑色和白色的球。</p>

<p>在每一步中，你可以选择两个相邻的球并交换它们。</p>

<p>返回「将所有黑色球都移到右侧，所有白色球都移到左侧所需的 <strong>最小步数</strong>」。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<strong>输入：</strong>s = "101"
<strong>输出：</strong>1
<strong>解释：</strong>我们可以按以下方式将所有黑色球移到右侧：
- 交换 s[0] 和 s[1]，s = "011"。
最开始，1 没有都在右侧，需要至少 1 步将其移到右侧。</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<strong>输入：</strong>s = "100"
<strong>输出：</strong>2
<strong>解释：</strong>我们可以按以下方式将所有黑色球移到右侧：
- 交换 s[0] 和 s[1]，s = "010"。
- 交换 s[1] 和 s[2]，s = "001"。
可以证明所需的最小步数为 2 。
</pre>

<p><strong class="example">示例 3：</strong></p>

<pre>
<strong>输入：</strong>s = "0111"
<strong>输出：</strong>0
<strong>解释：</strong>所有黑色球都已经在右侧。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n == s.length &lt;= 10<sup>5</sup></code></li>
	<li><code>s[i]</code> 不是 <code>'0'</code>，就是 <code>'1'</code>。</li>
</ul>

## 解题思路（中文）

### 方法一：计数模拟

> **思考**
>
> 相邻交换把所有 $1$ 换到右侧（或等价地把 $0$ 换到左侧），次数即每个 $1$ 右边的 $0$ 的个数之和。 $n \le 10^5$，从右往左扫：遇到 $1$ 时，它还要穿过尚未计入的右侧空位 $n-i-\textit{cnt}$。
>
> $\textit{cnt}$ 记录已经看到的 $1$，累加这些跨度即得最少交换。无需真正模拟移动。

我们考虑将所有的 $1$ 移到最右边，用一个变量 $\textit{cnt}$ 记录当前已经移动到最右边的 $1$ 的个数，用一个变量 $\textit{ans}$ 记录移动的次数。

我们从右往左遍历字符串，如果当前位置是 $1$，那么我们将 $\textit{cnt}$ 加一，同时将 $n - i - \textit{cnt}$ 加到 $\textit{ans}$ 中，其中 $n$ 是字符串的长度。最后返回 $\textit{ans}$ 即可。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是字符串的长度。

## Solution Explanation (English)

### Solution 1: Counting Simulation

> **Thinking**
>
> Adjacent swaps that send every $1$ to the right (equivalently every $0$ to the left) cost the number of $0$s to the right of each $1$. $n \le 10^5$. Scanning right to left, a $1$ still crosses $n-i-\textit{cnt}$ empty slots on its right.
>
> $\textit{cnt}$ is the number of ones already seen; summing those gaps is the minimum swap count. The balls need not be moved explicitly.

We consider moving all the '1's to the rightmost side. We use a variable $\textit{cnt}$ to record the current number of '1's that have been moved to the rightmost side, and a variable $\textit{ans}$ to record the number of moves.

We traverse the string from right to left. If the current position is '1', then we increment $\textit{cnt}$ by one, and add $n - i - \textit{cnt}$ to $\textit{ans}$, where $n$ is the length of the string. Finally, we return $\textit{ans}$.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the string.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入黑球白球串 s"]) --> A["初始化交换次数 ans=0 与黑球计数 cnt=0"]
    A --> B["从右向左逆序遍历下标 i"]
    B --> C{"s[i] == '1'?"}
    C -->|"是"| D["cnt 加 1 且 ans 累加 n - i - cnt"]
    C -->|"否"| E["继续向左扫描"]
    D --> E
    E --> Z(["扫描结束返回最少交换次数 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2938 Separate Black and White Balls.js](./2938%20Separate%20Black%20and%20White%20Balls.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/separate-black-and-white-balls/description/
 */

/**
 * @param {string} s
 * @return {number}
 */
function minimumSteps(s) {
    const n = s.length;
    let [ans, cnt] = [
        0,
        0
    ];
    for(let i = n - 1; ~i; --i){
        if (s[i] === '1') {
            ++cnt;
            ans += n - i - cnt;
        }
    }
    return ans;
}
```

### Go

> 源码：[2938 Separate Black and White Balls.go](./2938%20Separate%20Black%20and%20White%20Balls.go)

```go
// @desc see:https://leetcode.com/problems/separate-black-and-white-balls/description/

func minimumSteps(s string) (ans int64) {
	n := len(s)
	cnt := 0
	for i := n - 1; i >= 0; i-- {
		if s[i] == '1' {
			cnt++
			ans += int64(n - i - cnt)
		}
	}
	return
}
```

### Rust

> 源码：[2938 Separate Black and White Balls.rs](./2938%20Separate%20Black%20and%20White%20Balls.rs)

```rust
// @desc see:https://leetcode.com/problems/separate-black-and-white-balls/description/

impl Solution {
    pub fn minimum_steps(s: String) -> i64 {
        let mut blacks = 0_u64;
        let mut result = 0_u64;

        for c in s.bytes() {
            if c == b'0' {
                result += blacks;
            } else {
                blacks += 1;
            }
        }

        result as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2938](https://leetcode.cn/problems/separate-black-and-white-balls/description/) · [LeetCode #2938](https://leetcode.com/problems/separate-black-and-white-balls/description/)。
