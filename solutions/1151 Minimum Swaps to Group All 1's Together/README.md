# [1151. 最少交换次数来组合所有的 1 (Minimum Swaps to Group All 1's Together) 🔒](https://leetcode.cn/problems/minimum-swaps-to-group-all-1s-together/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`滑动窗口`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-swaps-to-group-all-1s-together/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-swaps-to-group-all-1s-together/description/) | 源码：[JavaScript](./1151%20Minimum%20Swaps%20to%20Group%20All%201's%20Together.js) · [Go](./1151%20Minimum%20Swaps%20to%20Group%20All%201's%20Together.go) · [Rust](./1151%20Minimum%20Swaps%20to%20Group%20All%201's%20Together.rs)

## 题目描述

<p>给出一个二进制数组&nbsp;<code>data</code>，你需要通过交换位置，将数组中 <strong>任何位置</strong> 上的 1 组合到一起，并返回所有可能中所需&nbsp;<strong>最少的交换次数</strong>。</p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<pre>
<strong>输入:</strong> data = [1,0,1,0,1]
<strong>输出:</strong> 1
<strong>解释: </strong>
有三种可能的方法可以把所有的 1 组合在一起：
[1,1,1,0,0]，交换 1 次；
[0,1,1,1,0]，交换 2 次；
[0,0,1,1,1]，交换 1 次。
所以最少的交换次数为 1。
</pre>

<p><strong>示例&nbsp; 2:</strong></p>

<pre>
<strong>输入：</strong>data =&nbsp;[0,0,0,1,0]
<strong>输出：</strong>0
<strong>解释： </strong>
由于数组中只有一个 1，所以不需要交换。</pre>

<p><strong>示例 3:</strong></p>

<pre>
<strong>输入：</strong>data =&nbsp;[1,0,1,0,1,0,0,1,1,0,1]
<strong>输出：3
解释：
</strong>交换 3 次，一种可行的只用 3 次交换的解决方案是 [0,0,0,0,0,1,1,1,1,1,1]。
</pre>

<p><strong>示例 4:</strong></p>

<pre>
<strong>输入:</strong> data = [1,0,1,0,1,0,1,1,1,0,1,0,0,1,1,1,0,0,1,1,1,0,1,0,1,1,0,0,0,1,1,1,1,0,0,1]
<strong>输出:</strong> 8
</pre>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>1 &lt;= data.length &lt;= 10<sup>5</sup></code></li>
	<li><code>data[i]</code>&nbsp;==&nbsp;<code>0</code>&nbsp;or&nbsp;<code>1</code>.</li>
</ul>

## 解题思路（中文）

### 方法一：滑动窗口

> **思考**
>
> 全部 $1$ 最终要落入某一长度为 $k$ 的窗口， $k$ 为数组中 $1$ 的个数。窗口内 $0$ 的个数即需交换进来的 $1$ 的个数，等价于 $k$ 减窗口内 $1$ 的个数。滑动统计最大窗内 $1$ 数，答案为 $k$ 减该最大值。

我们先统计数组中 $1$ 的个数，记为 $k$。然后我们使用滑动窗口，窗口大小为 $k$，窗口右边界从左向右移动，统计窗口内 $1$ 的个数，记为 $t$。每次移动窗口时，都更新 $t$ 的值，最后窗口右边界移动到数组末尾时，窗口内 $1$ 的个数最多，记为 $mx$。最后答案为 $k - mx$。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为数组长度。

## Solution Explanation (English)

### Solution 1: Sliding Window

> **Thinking**
>
> All $1$s must occupy some window of length $k$, the total number of $1$s. Zeros inside that window are the swaps needed, i.e. $k$ minus the number of $1$s already there. Slide to maximize $1$s in the window; the answer is $k$ minus that maximum.

First, we count the number of $1$s in the array, denoted as $k$. Then we use a sliding window of size $k$, moving the right boundary of the window from left to right, and count the number of $1$s in the window, denoted as $t$. Each time we move the window, we update the value of $t$. Finally, when the right boundary of the window moves to the end of the array, the number of $1$s in the window is the maximum, denoted as $mx$. The final answer is $k - mx$.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 0-1 数组 data"]) --> A["统计数组中 1 的总数 k"]
    A --> B["以 k 为固定长度滑窗统计初始 1 数量 t"]
    B --> C["向右滑窗并增减两端元素更新窗口 1 数量 t"]
    C --> D["维护窗口内最多 1 数量最大值 mx"]
    D --> E{"滑窗到达末尾?"}
    E -->|"否"| C
    E -->|"是"| Z(["返回最少交换次数 k - mx"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1151 Minimum Swaps to Group All 1's Together.js](./1151%20Minimum%20Swaps%20to%20Group%20All%201's%20Together.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-swaps-to-group-all-1s-together/description/
 */

function minSwaps(data) {
    const k = data.reduce((acc, cur)=>acc + cur, 0);
    let t = data.slice(0, k).reduce((acc, cur)=>acc + cur, 0);
    let mx = t;
    for(let i = k; i < data.length; ++i){
        t += data[i] - data[i - k];
        mx = Math.max(mx, t);
    }
    return k - mx;
}
```

### Go

> 源码：[1151 Minimum Swaps to Group All 1's Together.go](./1151%20Minimum%20Swaps%20to%20Group%20All%201's%20Together.go)

```go
// @desc see:https://leetcode.com/problems/minimum-swaps-to-group-all-1s-together/description/

func minSwaps(data []int) int {
	k := 0
	for _, v := range data {
		k += v
	}
	t := 0
	for _, v := range data[:k] {
		t += v
	}
	mx := t
	for i := k; i < len(data); i++ {
		t += data[i]
		t -= data[i-k]
		mx = max(mx, t)
	}
	return k - mx
}
```

### Rust

> 源码：[1151 Minimum Swaps to Group All 1's Together.rs](./1151%20Minimum%20Swaps%20to%20Group%20All%201's%20Together.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-swaps-to-group-all-1s-together/description/

impl Solution {
    pub fn min_swaps(data: Vec<i32>) -> i32 {
        let n = data.len();
        let m = data.iter().sum::<i32>() as usize;
        let mut sum = 0;
        let mut max_sum = 0;
        for i in 0..n {
            sum += data[i];
            if i >= m {
                sum -= data[i - m];
            }
            max_sum = max_sum.max(sum);
        }

        m as i32 - max_sum
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [warycat/rustgym](https://github.com/warycat/rustgym)（MIT）。
- 题目来源：[力扣中文 #1151](https://leetcode.cn/problems/minimum-swaps-to-group-all-1s-together/description/) · [LeetCode #1151](https://leetcode.com/problems/minimum-swaps-to-group-all-1s-together/description/)。
