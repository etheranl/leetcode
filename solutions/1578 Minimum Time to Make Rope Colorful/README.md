# [1578. 使绳子变成彩色的最短时间 (Minimum Time to Make Rope Colorful)](https://leetcode.cn/problems/minimum-time-to-make-rope-colorful/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`字符串`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-time-to-make-rope-colorful/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-time-to-make-rope-colorful/description/) | 源码：[JavaScript](./1578%20Minimum%20Time%20to%20Make%20Rope%20Colorful.js) · [Go](./1578%20Minimum%20Time%20to%20Make%20Rope%20Colorful.go) · [Rust](./1578%20Minimum%20Time%20to%20Make%20Rope%20Colorful.rs)

## 题目描述

<p>Alice 把 <code>n</code> 个气球排列在一根绳子上。给你一个下标从 <strong>0</strong> 开始的字符串 <code>colors</code> ，其中 <code>colors[i]</code> 是第 <code>i</code> 个气球的颜色。</p>

<p>Alice 想要把绳子装扮成 <b>五颜六色的</b>&nbsp;，且她不希望两个连续的气球涂着相同的颜色，所以她喊来 Bob 帮忙。Bob 可以从绳子上移除一些气球使绳子变成 <strong>彩色</strong> 。给你一个 <strong>下标从 0 开始&nbsp;</strong>的整数数组 <code>neededTime</code> ，其中 <code>neededTime[i]</code> 是 Bob 从绳子上移除第 <code>i</code> 个气球需要的时间（以秒为单位）。</p>

<p>返回 Bob 使绳子变成 <strong>彩色</strong> 需要的 <strong>最少时间</strong> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>
<img alt="" src="./images/ballon1.jpg" style="width: 404px; height: 243px;" />
<pre>
<strong>输入：</strong>colors = "abaac", neededTime = [1,2,3,4,5]
<strong>输出：</strong>3
<strong>解释：</strong>在上图中，'a' 是蓝色，'b' 是红色且 'c' 是绿色。
Bob 可以移除下标 2 的蓝色气球。这将花费 3 秒。
移除后，不存在两个连续的气球涂着相同的颜色。总时间 = 3 。</pre>

<p><strong>示例 2：</strong></p>
<img alt="" src="./images/balloon2.jpg" style="width: 244px; height: 243px;" />
<pre>
<strong>输入：</strong>colors = "abc", neededTime = [1,2,3]
<strong>输出：</strong>0
<strong>解释：</strong>绳子已经是彩色的，Bob 不需要从绳子上移除任何气球。
</pre>

<p><strong>示例 3：</strong></p>
<img alt="" src="./images/balloon3.jpg" style="width: 404px; height: 243px;" />
<pre>
<strong>输入：</strong>colors = "aabaa", neededTime = [1,2,3,4,1]
<strong>输出：</strong>2
<strong>解释：</strong>Bob 会移除下标 0 和下标 4 处的气球。这两个气球各需要 1 秒来移除。
移除后，不存在两个连续的气球涂着相同的颜色。总时间 = 1 + 1 = 2 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == colors.length == neededTime.length</code></li>
	<li><code>1 &lt;= n &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= neededTime[i] &lt;= 10<sup>4</sup></code></li>
	<li><code>colors</code> 仅由小写英文字母组成</li>
</ul>

## 解题思路（中文）

### 方法一：双指针 + 贪心

> **思考**
>
> 相邻同色气球必须删到只剩一个，代价为被删气球的时间。 $n\le 10^5$，不同颜色互不影响，只需处理每一段连续同色。
>
> 双指针划出一段同色区间，累加时间并记下最大值。留下最贵的那一个、删掉其余，代价为总和减最大值。各段独立，从左扫到右即可。

我们可以用双指针指向当前连续相同颜色的气球的首尾，然后计算出当前连续相同颜色的气球的总时间 $s$，以及最大的时间 $mx$。如果当前连续相同颜色的气球个数大于 $1$，那么我们可以贪心地选择保留时间最大的气球，然后移除其它相同颜色的气球，耗时 $s - mx$，累加到答案中。接下来继续遍历，直到遍历完所有气球。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为气球的个数。

## Solution Explanation (English)

### Solution 1: Two Pointers + Greedy

> **Thinking**
>
> Adjacent equal colors must be reduced to one balloon, paying the deleted times. $n\le 10^5$, and different colors never interact, so each run is independent.
>
> Two pointers mark a monochrome segment, summing times and tracking the maximum. Keep the most expensive balloon and delete the rest, paying the sum minus that maximum. Scan every run once.

We can use two pointers to point to the beginning and end of the current consecutive balloons with the same color, then calculate the total time $s$ of these consecutive balloons with the same color, as well as the maximum time $mx$. If the number of consecutive balloons with the same color is greater than $1$, we can greedily choose to keep the balloon with the maximum time and remove the other balloons with the same color, which takes time $s - mx$, and add it to the answer. Then we continue to traverse until all balloons are traversed.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the number of balloons.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入颜色串 colors 与时间 neededTime"]) --> A["初始化 ans = 0，左指针 i = 0"]
    A --> B{"i 小于 n?"}
    B -->|"是"| C["右指针 j 向右扩展完当前连续同色段"]
    C --> D["统计该段总时间 s 与最大单气球时间 mx"]
    D --> E["保留最贵气球，累加代价 ans += s - mx，令 i = j"]
    E --> B
    B -->|"否"| Z(["返回最短总时间 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1578 Minimum Time to Make Rope Colorful.js](./1578%20Minimum%20Time%20to%20Make%20Rope%20Colorful.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-time-to-make-rope-colorful/description/
 */

/**
 * @param {string} colors
 * @param {number[]} neededTime
 * @return {number}
 */
function minCost(colors, neededTime) {
    let ans = 0;
    const n = neededTime.length;
    for(let i = 0, j = 0; i < n; i = j){
        j = i;
        let [s, mx] = [
            0,
            0
        ];
        while(j < n && colors[j] === colors[i]){
            s += neededTime[j];
            mx = Math.max(mx, neededTime[j]);
            ++j;
        }
        if (j - i > 1) {
            ans += s - mx;
        }
    }
    return ans;
}
```

### Go

> 源码：[1578 Minimum Time to Make Rope Colorful.go](./1578%20Minimum%20Time%20to%20Make%20Rope%20Colorful.go)

```go
// @desc see:https://leetcode.com/problems/minimum-time-to-make-rope-colorful/description/

func minCost(colors string, neededTime []int) (ans int) {
	n := len(colors)
	for i, j := 0, 0; i < n; i = j {
		j = i
		s, mx := 0, 0
		for j < n && colors[j] == colors[i] {
			s += neededTime[j]
			mx = max(mx, neededTime[j])
			j++
		}
		if j-i > 1 {
			ans += s - mx
		}
	}
	return
}
```

### Rust

> 源码：[1578 Minimum Time to Make Rope Colorful.rs](./1578%20Minimum%20Time%20to%20Make%20Rope%20Colorful.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-time-to-make-rope-colorful/description/

impl Solution {
    pub fn min_cost(colors: String, needed_time: Vec<i32>) -> i32 {
        let n = needed_time.len();
        let mut ans = 0;
        let bytes = colors.as_bytes();
        let mut i = 0;

        while i < n {
            let mut j = i;
            let mut s = 0;
            let mut mx = 0;

            while j < n && bytes[j] == bytes[i] {
                s += needed_time[j];
                mx = mx.max(needed_time[j]);
                j += 1;
            }

            if j - i > 1 {
                ans += s - mx;
            }
            i = j;
        }

        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1578](https://leetcode.cn/problems/minimum-time-to-make-rope-colorful/description/) · [LeetCode #1578](https://leetcode.com/problems/minimum-time-to-make-rope-colorful/description/)。
