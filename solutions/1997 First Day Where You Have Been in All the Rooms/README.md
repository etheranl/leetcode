# [1997. 访问完所有房间的第一天 (First Day Where You Have Been in All the Rooms)](https://leetcode.cn/problems/first-day-where-you-have-been-in-all-the-rooms/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/first-day-where-you-have-been-in-all-the-rooms/description/) · [LeetCode 英文题面](https://leetcode.com/problems/first-day-where-you-have-been-in-all-the-rooms/description/) | 源码：[JavaScript](./1997%20First%20Day%20Where%20You%20Have%20Been%20in%20All%20the%20Rooms.js) · [Go](./1997%20First%20Day%20Where%20You%20Have%20Been%20in%20All%20the%20Rooms.go) · [Rust](./1997%20First%20Day%20Where%20You%20Have%20Been%20in%20All%20the%20Rooms.rs)

## 题目描述

<p>你需要访问&nbsp;<code>n</code> 个房间，房间从 <code>0</code> 到 <code>n - 1</code> 编号。同时，每一天都有一个日期编号，从 <code>0</code> 开始，依天数递增。你每天都会访问一个房间。</p>

<p>最开始的第 <code>0</code> 天，你访问&nbsp;<code>0</code> 号房间。给你一个长度为 <code>n</code> 且 <strong>下标从 0 开始</strong> 的数组 <code>nextVisit</code> 。在接下来的几天中，你访问房间的 <strong>次序</strong> 将根据下面的 <strong>规则</strong> 决定：</p>

<ul>
	<li>假设某一天，你访问&nbsp;<code>i</code> 号房间。</li>
	<li>如果算上本次访问，访问&nbsp;<code>i</code> 号房间的次数为 <strong>奇数</strong> ，那么 <strong>第二天</strong> 需要访问&nbsp;<code>nextVisit[i]</code> 所指定的房间，其中 <code>0 &lt;= nextVisit[i] &lt;= i</code> 。</li>
	<li>如果算上本次访问，访问&nbsp;<code>i</code> 号房间的次数为 <strong>偶数</strong> ，那么 <strong>第二天</strong> 需要访问&nbsp;<code>(i + 1) mod n</code> 号房间。</li>
</ul>

<p>请返回你访问完所有房间的第一天的日期编号。题目数据保证总是存在这样的一天。由于答案可能很大，返回对 <code>10<sup>9</sup> + 7</code> 取余后的结果。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>nextVisit = [0,0]
<strong>输出：</strong>2
<strong>解释：</strong>
- 第 0 天，你访问房间 0 。访问 0 号房间的总次数为 1 ，次数为奇数。
&nbsp; 下一天你需要访问房间的编号是 nextVisit[0] = 0
- 第 1 天，你访问房间 0 。访问 0 号房间的总次数为 2 ，次数为偶数。
&nbsp; 下一天你需要访问房间的编号是 (0 + 1) mod 2 = 1
- 第 2 天，你访问房间 1 。这是你第一次完成访问所有房间的那天。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>nextVisit = [0,0,2]
<strong>输出：</strong>6
<strong>解释：</strong>
你每天访问房间的次序是 [0,0,1,0,0,1,2,...] 。
第 6 天是你访问完所有房间的第一天。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>nextVisit = [0,1,2,0]
<strong>输出：</strong>6
<strong>解释：</strong>
你每天访问房间的次序是 [0,0,1,1,2,2,3,...] 。
第 6 天是你访问完所有房间的第一天。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == nextVisit.length</code></li>
	<li><code>2 &lt;= n &lt;= 10<sup>5</sup></code></li>
	<li><code>0 &lt;= nextVisit[i] &lt;= i</code></li>
</ul>

## 解题思路（中文）

### 方法一：动态规划

> **思考**
>
> 访问奇偶决定下一步去 $\textit{nextVisit}[i]$ 还是 $i+1$，模拟天数可达 $10^{9}$ 量级。第一次走到房间 $i$ 的日期 $f[i]$ 只依赖更小下标。
>
> 从 $i-1$ 首次到达再折返 $\textit{nextVisit}[i-1]$，区间 $[\textit{nextVisit}[i-1],i-1]$ 的奇偶与第一次走过时相同，故这段耗时再次为 $f[i-1]-f[\textit{nextVisit}[i-1]]$，外加两天。
>
> 线性递推并取模。

我们定义 $f[i]$ 表示第一次访问第 $i$ 号房间的日期编号，那么答案就是 $f[n - 1]$。

我们考虑第一次到达第 $i-1$ 号房间的日期编号，记为 $f[i-1]$，此时需要花一天的时间回退到第 $\textit{nextVisit}[i-1]$ 号房间，为什么是回退呢？因为题目限制了 $0 \leq \textit{nextVisit}[i] \leq i$。

回退之后，此时第 $\textit{nextVisit}[i-1]$ 号房间的访问为奇数次，而第 $[\textit{nextVisit}[i-1]+1,..i-1]$ 号房间均被访问偶数次，那么这时候我们从第 $\textit{nextVisit}[i-1]$ 号房间再次走到第 $i-1$ 号房间，就需要花费 $f[i-1] - f[\textit{nextVisit}[i-1]]$ 天的时间，然后再花费一天的时间到达第 $i$ 号房间，因此 $f[i] = f[i-1] + 1 + f[i-1] - f[\textit{nextVisit}[i-1]] + 1$。由于 $f[i]$ 可能很大，因此需要对 $10^9 + 7$ 取余，并且为了防止负数，需要加上 $10^9 + 7$。

最后返回 $f[n-1]$ 即可。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为房间数。

## Solution Explanation (English)

### Solution 1: Dynamic Programming

> **Thinking**
>
> Parity of visits sends us to $\textit{nextVisit}[i]$ or $i+1$, and the day count can reach $10^9$. The first day $f[i]$ we enter room $i$ depends only on smaller indices.
>
> After the first visit to $i-1$ we bounce to $\textit{nextVisit}[i-1]$; the interval in between repeats the earlier timeline, costing $f[i-1]-f[\textit{nextVisit}[i-1]]$ plus two extra days.
>
> A linear recurrence modulo $10^9+7$ yields $f[n-1]$.

We define $f[i]$ as the date number of the first visit to the $i$-th room, so the answer is $f[n - 1]$.

Consider the date number of the first arrival at the $(i-1)$-th room, denoted as $f[i-1]$. At this time, it takes one day to return to the $\textit{nextVisit}[i-1]$-th room. Why return? Because the problem restricts $0 \leq \textit{nextVisit}[i] \leq i$.

After returning, the $\textit{nextVisit}[i-1]$-th room is visited an odd number of times, and the rooms from $\textit{nextVisit}[i-1]+1$ to $i-1$ are visited an even number of times. At this time, we go to the $(i-1)$-th room again from the $\textit{nextVisit}[i-1]$-th room, which takes $f[i-1] - f[\textit{nextVisit}[i-1]]$ days, and then it takes one more day to reach the $i$-th room. Therefore, $f[i] = f[i-1] + 1 + f[i-1] - f[\textit{nextVisit}[i-1]] + 1$. Since $f[i]$ may be very large, we need to take the remainder of $10^9 + 7$, and to prevent negative numbers, we need to add $10^9 + 7$.

Finally, return $f[n-1]$.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the number of rooms.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nextVisit 数组"]) --> A["初始化 DP 数组 f[0] = 0"]
    A --> B["顺序遍历房间 i = 1 到 n - 1"]
    B --> C["首次到 i - 1 需 f[i - 1] 天，再折返 nextVisit[i - 1] 耗 1 天"]
    C --> D["重走区间耗时 f[i - 1] - f[nextVisit[i - 1]]，再向前一步耗 1 天"]
    D --> E["状态转移 f[i] = (2 × f[i - 1] - f[nextVisit[i - 1]] + 2 + M) mod M"]
    E --> B
    B -->|"遍历结束"| Z(["返回到达最后一个房间的天数 f[n - 1]"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1997 First Day Where You Have Been in All the Rooms.js](./1997%20First%20Day%20Where%20You%20Have%20Been%20in%20All%20the%20Rooms.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/first-day-where-you-have-been-in-all-the-rooms/description/
 */

/**
 * @param {number[]} nextVisit
 * @return {number}
 */
function firstDayBeenInAllRooms(nextVisit) {
    const n = nextVisit.length;
    const mod = 1e9 + 7;
    const f = new Array(n).fill(0);
    for(let i = 1; i < n; ++i){
        f[i] = (f[i - 1] + 1 + f[i - 1] - f[nextVisit[i - 1]] + 1 + mod) % mod;
    }
    return f[n - 1];
}
```

### Go

> 源码：[1997 First Day Where You Have Been in All the Rooms.go](./1997%20First%20Day%20Where%20You%20Have%20Been%20in%20All%20the%20Rooms.go)

```go
// @desc see:https://leetcode.com/problems/first-day-where-you-have-been-in-all-the-rooms/description/

func firstDayBeenInAllRooms(nextVisit []int) int {
	n := len(nextVisit)
	f := make([]int, n)
	const mod = 1e9 + 7
	for i := 1; i < n; i++ {
		f[i] = (f[i-1] + 1 + f[i-1] - f[nextVisit[i-1]] + 1 + mod) % mod
	}
	return f[n-1]
}
```

### Rust

> 源码：[1997 First Day Where You Have Been in All the Rooms.rs](./1997%20First%20Day%20Where%20You%20Have%20Been%20in%20All%20the%20Rooms.rs)

```rust
// @desc see:https://leetcode.com/problems/first-day-where-you-have-been-in-all-the-rooms/description/

impl Solution {
    const MODULUS: u32 = 1_000_000_007;

    pub fn first_day_been_in_all_rooms(next_visit: Vec<i32>) -> i32 {
        let mut cache = next_visit;

        cache.pop();

        let mut sum = 0;

        for i in 0..cache.len() {
            let prev = cache[i].cast_unsigned() as usize;

            sum += sum + 2 + Self::MODULUS;
            sum -= cache.get(prev.wrapping_sub(1)).copied().unwrap_or(0).cast_unsigned();

            sum = sum.checked_sub(Self::MODULUS).unwrap_or(sum);
            sum = sum.checked_sub(Self::MODULUS).unwrap_or(sum);
            sum = sum.checked_sub(Self::MODULUS).unwrap_or(sum);

            cache[i] = sum as _;
        }

        sum as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1997](https://leetcode.cn/problems/first-day-where-you-have-been-in-all-the-rooms/description/) · [LeetCode #1997](https://leetcode.com/problems/first-day-where-you-have-been-in-all-the-rooms/description/)。
