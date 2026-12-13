# [1326. 灌溉花园的最少水龙头数目 (Minimum Number of Taps to Open to Water a Garden)](https://leetcode.cn/problems/minimum-number-of-taps-to-open-to-water-a-garden/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-number-of-taps-to-open-to-water-a-garden/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-number-of-taps-to-open-to-water-a-garden/description/) | 源码：[JavaScript](./1326%20Minimum%20Number%20of%20Taps%20to%20Open%20to%20Water%20a%20Garden.js) · [Go](./1326%20Minimum%20Number%20of%20Taps%20to%20Open%20to%20Water%20a%20Garden.go) · [Rust](./1326%20Minimum%20Number%20of%20Taps%20to%20Open%20to%20Water%20a%20Garden.rs)

## 题目描述

<p>在 x 轴上有一个一维的花园。花园长度为&nbsp;<code>n</code>，从点&nbsp;<code>0</code>&nbsp;开始，到点&nbsp;<code>n</code>&nbsp;结束。</p>

<p>花园里总共有&nbsp;<code>n + 1</code> 个水龙头，分别位于&nbsp;<code>[0, 1, ..., n]</code> 。</p>

<p>给你一个整数&nbsp;<code>n</code>&nbsp;和一个长度为&nbsp;<code>n + 1</code> 的整数数组&nbsp;<code>ranges</code>&nbsp;，其中&nbsp;<code>ranges[i]</code> （下标从 0 开始）表示：如果打开点&nbsp;<code>i</code>&nbsp;处的水龙头，可以灌溉的区域为&nbsp;<code>[i -&nbsp; ranges[i], i + ranges[i]]</code>&nbsp;。</p>

<p>请你返回可以灌溉整个花园的&nbsp;<strong>最少水龙头数目</strong>&nbsp;。如果花园始终存在无法灌溉到的地方，请你返回&nbsp;<strong>-1</strong>&nbsp;。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img alt="" src="./images/1685_example_1.png" /></p>

<pre>
<strong>输入：</strong>n = 5, ranges = [3,4,1,1,0,0]
<strong>输出：</strong>1
<strong>解释：
</strong>点 0 处的水龙头可以灌溉区间 [-3,3]
点 1 处的水龙头可以灌溉区间 [-3,5]
点 2 处的水龙头可以灌溉区间 [1,3]
点 3 处的水龙头可以灌溉区间 [2,4]
点 4 处的水龙头可以灌溉区间 [4,4]
点 5 处的水龙头可以灌溉区间 [5,5]
只需要打开点 1 处的水龙头即可灌溉整个花园 [0,5] 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>n = 3, ranges = [0,0,0,0]
<strong>输出：</strong>-1
<strong>解释：</strong>即使打开所有水龙头，你也无法灌溉整个花园。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 10<sup>4</sup></code></li>
	<li><code>ranges.length == n + 1</code></li>
	<li><code>0 &lt;= ranges[i] &lt;= 100</code></li>
</ul>

## 解题思路（中文）

### 方法一：贪心

> **思考**
>
> 每个水龙头覆盖一段 $[i-r_i,i+r_i]$，要覆盖 $[0,n]$ 的最少个数。枚举子集， $n \le 10^4$ 不可行。覆盖同一左端点时，右端更远者更优，问题与跳跃游戏相同：把每个区间改写成「从左端能跳到的最远右端」 $\textit{last}[l]$。
>
> 再沿位置推进，维护当前能到的最远 $mx$ 与上一段终点 $\textit{pre}$；走到 $\textit{pre}$ 就新开一个水龙头。若某点 $mx \le i$，则无法覆盖。

我们注意到，对于所有能覆盖某个左端点的水龙头，选择能覆盖最远右端点的那个水龙头是最优的。

因此，我们可以先预处理数组 $\textit{ranges}$，对于第 $i$ 个水龙头，它能覆盖的左端点 $l = \max(0, i - \textit{ranges}[i])$，右端点 $r = i + \textit{ranges}[i]$，我们算出所有能覆盖左端点 $l$ 的水龙头中，右端点最大的那个位置，记录在数组 $\textit{last}[i]$ 中。

然后我们定义以下三个变量，其中：

- 变量 $\textit{ans}$ 表示最终答案，即最少水龙头数目；
- 变量 $mx$ 表示当前能覆盖的最远右端点；
- 变量 $\textit{pre}$ 表示上一个水龙头覆盖的最远右端点。

我们在 $[0,...n-1]$ 的范围内遍历所有位置，对于当前位置 $i$，我们用 $\textit{last}[i]$ 更新 $mx$，即 $mx = \max(mx, \textit{last}[i])$。

- 如果 $mx \leq i$，说明无法覆盖下一个位置，返回 $-1$。
- 如果 $\textit{pre} = i$，说明需要使用一个新的子区间，因此我们将 $\textit{ans}$ 加 $1$，并且更新 $\textit{pre} = mx$。

遍历结束后，返回 $\textit{ans}$ 即可。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为花园的长度。

相似题目：

- [45. 跳跃游戏 II](https://github.com/doocs/leetcode/blob/main/solution/0000-0099/0045.Jump%20Game%20II/README.md)
- [55. 跳跃游戏](https://github.com/doocs/leetcode/blob/main/solution/0000-0099/0055.Jump%20Game/README.md)
- [1024. 视频拼接](https://github.com/doocs/leetcode/blob/main/solution/1000-1099/1024.Video%20Stitching/README.md)

## Solution Explanation (English)

### Solution 1: Greedy

> **Thinking**
>
> Each tap covers $[i-r_i,i+r_i]$; we want the fewest taps that cover $[0,n]$. Subset search is impossible for $n \le 10^4$. Among taps that cover the same left end, the one that reaches farthest right is best, which is the jump-game setting: store in $\textit{last}[l]$ the farthest right reachable from $l$.
>
> Scanning positions, we keep the current reach $mx$ and the previous segment end $\textit{pre}$; hitting $\textit{pre}$ opens one more tap. If $mx \le i$ at any point, coverage fails.

We note that for all taps that can cover a certain left endpoint, choosing the tap that can cover the farthest right endpoint is optimal.

Therefore, we can preprocess the array $\textit{ranges}$. For the $i$-th tap, it can cover the left endpoint $l = \max(0, i - \textit{ranges}[i])$ and the right endpoint $r = i + \textit{ranges}[i]$. We calculate the position of the tap that can cover the left endpoint $l$ with the farthest right endpoint and record it in the array $\textit{last}[i]$.

Then we define the following three variables:

- Variable $\textit{ans}$ represents the final answer, i.e., the minimum number of taps;
- Variable $mx$ represents the farthest right endpoint that can currently be covered;
- Variable $\textit{pre}$ represents the farthest right endpoint covered by the previous tap.

We traverse all positions in the range $[0, \ldots, n-1]$. For the current position $i$, we use $\textit{last}[i]$ to update $mx$, i.e., $mx = \max(mx, \textit{last}[i])$.

- If $mx \leq i$, it means the next position cannot be covered, so we return $-1$.
- If $\textit{pre} = i$, it means a new subinterval needs to be used, so we increment $\textit{ans}$ by $1$ and update $\textit{pre} = mx$.

After the traversal, we return $\textit{ans}$.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the garden.

Similar problems:

- [45. Jump Game II](https://github.com/doocs/leetcode/blob/main/solution/0000-0099/0045.Jump%20Game%20II/README.md)
- [55. Jump Game](https://github.com/doocs/leetcode/blob/main/solution/0000-0099/0055.Jump%20Game/README.md)
- [1024. Video Stitching](https://github.com/doocs/leetcode/blob/main/solution/1000-1099/1024.Video%20Stitching/README.md)

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入长度 n 与 ranges"]) --> A["预处理左端能覆盖的最远右端 last[l]"]
    A --> B["遍历 i=0..n-1, 更新最远可达 mx = max(mx, last[i])"]
    B --> C{"mx ≤ i?"}
    C -->|"是"| D(["无法覆盖返回 -1"])
    C -->|"否"| E{"到达当前水龙头边界 i = pre?"}
    E -->|"是"| F["ans 加 1 并扩展边界 pre = mx"]
    E -->|"否"| B
    F --> B
    B -->|"遍历完成"| Z(["返回最少水龙头数 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1326 Minimum Number of Taps to Open to Water a Garden.js](./1326%20Minimum%20Number%20of%20Taps%20to%20Open%20to%20Water%20a%20Garden.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-number-of-taps-to-open-to-water-a-garden/description/
 */

/**
 * @param {number} n
 * @param {number[]} ranges
 * @return {number}
 */
function minTaps(n, ranges) {
    const last = new Array(n + 1).fill(0);
    for(let i = 0; i < n + 1; ++i){
        const l = Math.max(0, i - ranges[i]);
        const r = i + ranges[i];
        last[l] = Math.max(last[l], r);
    }
    let ans = 0;
    let mx = 0;
    let pre = 0;
    for(let i = 0; i < n; ++i){
        mx = Math.max(mx, last[i]);
        if (mx <= i) {
            return -1;
        }
        if (pre == i) {
            ++ans;
            pre = mx;
        }
    }
    return ans;
}
```

### Go

> 源码：[1326 Minimum Number of Taps to Open to Water a Garden.go](./1326%20Minimum%20Number%20of%20Taps%20to%20Open%20to%20Water%20a%20Garden.go)

```go
// @desc see:https://leetcode.com/problems/minimum-number-of-taps-to-open-to-water-a-garden/description/

func minTaps(n int, ranges []int) (ans int) {
	last := make([]int, n+1)
	for i, x := range ranges {
		l, r := max(0, i-x), i+x
		last[l] = max(last[l], r)
	}
	var pre, mx int
	for i, j := range last[:n] {
		mx = max(mx, j)
		if mx <= i {
			return -1
		}
		if pre == i {
			ans++
			pre = mx
		}
	}
	return
}
```

### Rust

> 源码：[1326 Minimum Number of Taps to Open to Water a Garden.rs](./1326%20Minimum%20Number%20of%20Taps%20to%20Open%20to%20Water%20a%20Garden.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-number-of-taps-to-open-to-water-a-garden/description/

impl Solution {
    #[allow(dead_code)]
    pub fn min_taps(n: i32, ranges: Vec<i32>) -> i32 {
        let mut last = vec![0; (n + 1) as usize];
        let mut ans = 0;
        let mut mx = 0;
        let mut pre = 0;

        // Initialize the last vector
        for (i, &r) in ranges.iter().enumerate() {
            if (i as i32) - r >= 0 {
                last[((i as i32) - r) as usize] =
                    std::cmp::max(last[((i as i32) - r) as usize], (i as i32) + r);
            } else {
                last[0] = std::cmp::max(last[0], (i as i32) + r);
            }
        }

        for i in 0..n as usize {
            mx = std::cmp::max(mx, last[i]);
            if mx <= (i as i32) {
                return -1;
            }
            if pre == (i as i32) {
                ans += 1;
                pre = mx;
            }
        }

        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1326](https://leetcode.cn/problems/minimum-number-of-taps-to-open-to-water-a-garden/description/) · [LeetCode #1326](https://leetcode.com/problems/minimum-number-of-taps-to-open-to-water-a-garden/description/)。
