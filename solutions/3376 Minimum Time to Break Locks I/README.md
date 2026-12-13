# [3376. 破解锁的最少时间 I (Minimum Time to Break Locks I)](https://leetcode.cn/problems/minimum-time-to-break-locks-i/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`位运算`、`广度优先搜索`、`数组`、`动态规划`、`回溯`、`位掩码`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-time-to-break-locks-i/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-time-to-break-locks-i/description/) | 源码：[JavaScript](./3376%20Minimum%20Time%20to%20Break%20Locks%20I.js) · [Go](./3376%20Minimum%20Time%20to%20Break%20Locks%20I.go) · [Rust](./3376%20Minimum%20Time%20to%20Break%20Locks%20I.rs)

## 题目描述

<p>Bob 被困在了一个地窖里，他需要破解 <code>n</code>&nbsp;个锁才能逃出地窖，每一个锁都需要一定的 <strong>能量</strong>&nbsp;才能打开。每一个锁需要的能量存放在一个数组&nbsp;<code>strength</code>&nbsp;里，其中&nbsp;<code>strength[i]</code>&nbsp;表示打开第 <code>i</code>&nbsp;个锁需要的能量。</p>

<p>Bob 有一把剑，它具备以下的特征：</p>

<ul>
	<li>一开始剑的能量为 0 。</li>
	<li>剑的能量增加因子&nbsp;<code><font face="monospace">x</font></code>&nbsp;一开始的值为 1 。</li>
	<li>每分钟，剑的能量都会增加当前的&nbsp;<code>x</code>&nbsp;值。</li>
	<li>打开第 <code>i</code>&nbsp;把锁，剑的能量需要到达 <strong>至少</strong>&nbsp;<code>strength[i]</code>&nbsp;。</li>
	<li>打开一把锁以后，剑的能量会变回 0 ，<code>x</code>&nbsp;的值会增加一个给定的值 <code>k</code>&nbsp;。</li>
</ul>

<p>你的任务是打开所有 <code>n</code>&nbsp;把锁并逃出地窖，请你求出需要的 <strong>最少</strong>&nbsp;分钟数。</p>

<p>请你返回 Bob<strong>&nbsp;</strong>打开所有 <code>n</code>&nbsp;把锁需要的 <strong>最少</strong>&nbsp;时间。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>strength = [3,4,1], k = 1</span></p>

<p><span class="example-io"><b>输出：</b>4</span></p>

<p><b>解释：</b></p>

<table style="border: 1px solid black;">
	<tbody>
		<tr>
			<th style="border: 1px solid black;">时间</th>
			<th style="border: 1px solid black;">能量</th>
			<th style="border: 1px solid black;">x</th>
			<th style="border: 1px solid black;">操作</th>
			<th style="border: 1px solid black;">更新后的 x</th>
		</tr>
		<tr>
			<td style="border: 1px solid black;">0</td>
			<td style="border: 1px solid black;">0</td>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;">什么也不做</td>
			<td style="border: 1px solid black;">1</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;">打开第 3&nbsp;把锁</td>
			<td style="border: 1px solid black;">2</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">2</td>
			<td style="border: 1px solid black;">2</td>
			<td style="border: 1px solid black;">2</td>
			<td style="border: 1px solid black;">什么也不做</td>
			<td style="border: 1px solid black;">2</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">3</td>
			<td style="border: 1px solid black;">4</td>
			<td style="border: 1px solid black;">2</td>
			<td style="border: 1px solid black;">打开第 2 把锁</td>
			<td style="border: 1px solid black;">3</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">4</td>
			<td style="border: 1px solid black;">3</td>
			<td style="border: 1px solid black;">3</td>
			<td style="border: 1px solid black;">打开第 1 把锁</td>
			<td style="border: 1px solid black;">3</td>
		</tr>
	</tbody>
</table>

<p>无法用少于 4 分钟打开所有的锁，所以答案为 4 。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>strength = [2,5,4], k = 2</span></p>

<p><span class="example-io"><b>输出：</b>5</span></p>

<p><b>解释：</b></p>

<table style="border: 1px solid black;">
	<tbody>
		<tr>
			<th style="border: 1px solid black;">时间</th>
			<th style="border: 1px solid black;">能量</th>
			<th style="border: 1px solid black;">x</th>
			<th style="border: 1px solid black;">操作</th>
			<th style="border: 1px solid black;">更新后的 x</th>
		</tr>
		<tr>
			<td style="border: 1px solid black;">0</td>
			<td style="border: 1px solid black;">0</td>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;">什么也不做</td>
			<td style="border: 1px solid black;">1</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;">什么也不做</td>
			<td style="border: 1px solid black;">1</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">2</td>
			<td style="border: 1px solid black;">2</td>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;">打开第 1 把锁</td>
			<td style="border: 1px solid black;">3</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">3</td>
			<td style="border: 1px solid black;">3</td>
			<td style="border: 1px solid black;">3</td>
			<td style="border: 1px solid black;">什么也不做</td>
			<td style="border: 1px solid black;">3</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">4</td>
			<td style="border: 1px solid black;">6</td>
			<td style="border: 1px solid black;">3</td>
			<td style="border: 1px solid black;">打开第 2 把锁</td>
			<td style="border: 1px solid black;">5</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">5</td>
			<td style="border: 1px solid black;">5</td>
			<td style="border: 1px solid black;">5</td>
			<td style="border: 1px solid black;">打开第 3 把锁</td>
			<td style="border: 1px solid black;">7</td>
		</tr>
	</tbody>
</table>

<p>无法用少于 5 分钟打开所有的锁，所以答案为 5 。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == strength.length</code></li>
	<li><code>1 &lt;= n &lt;= 8</code></li>
	<li><code>1 &lt;= k &lt;= 10</code></li>
	<li><code>1 &lt;= strength[i] &lt;= 10<sup>6</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 锁的顺序影响能量： $x$ 从 $1$ 起每次破锁后增加 $K$。 $n \le 8$，可对排列状压。
>
> $\textit{dfs}(i)$ 表示已破集合为 $i$ 的最短时间。当前能量为 $1+|i|\cdot K$，枚举未破的锁 $s$，耗时 $\lceil s/x \rceil$。
>
> 全破时返回 $0$。状态 $2^n$、转移 $n$，足以覆盖约束。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> The order of locks changes the energy: $x$ starts at $1$ and grows by $K$ after each break. With $n \le 8$ we may DP over subsets.
>
> $\textit{dfs}(i)$ is the remaining time after set $i$ is broken. Energy is $1+|i|\cdot K$; an unbroken lock $s$ costs $\lceil s/x \rceil$.
>
> The full set returns $0$. There are $2^n$ states and $n$ transitions, which fits the limits.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入锁强度 strength 与增量 K"]) --> A["初始化记忆化数组 f 与递归 dfs(mask)"]
    A --> B{"mask 是否所有锁已破?"}
    B -->|"是"| C(["返回耗时 0"])
    B -->|"否"| D["计算当前能量 x = 1 + K × 已破锁数"]
    D --> E["枚举未破锁 i 计算耗时并转移取最小"]
    E --> Z(["返回 dfs(0) 最少总时间"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3376 Minimum Time to Break Locks I.js](./3376%20Minimum%20Time%20to%20Break%20Locks%20I.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-time-to-break-locks-i/description/
 */

/**
 * @param {number[]} strength
 * @param {number} k
 * @return {number}
 */
function findMinimumTime(strength, K) {
    const n = strength.length;
    const f = Array(1 << n).fill(-1);
    const dfs = (i)=>{
        if (i === (1 << n) - 1) {
            return 0;
        }
        if (f[i] !== -1) {
            return f[i];
        }
        f[i] = Infinity;
        const x = 1 + K * bitCount(i);
        for(let j = 0; j < n; ++j){
            if ((i >> j & 1) == 0) {
                f[i] = Math.min(f[i], dfs(i | 1 << j) + Math.ceil(strength[j] / x));
            }
        }
        return f[i];
    };
    return dfs(0);
}
function bitCount(i) {
    i = i - (i >>> 1 & 0x55555555);
    i = (i & 0x33333333) + (i >>> 2 & 0x33333333);
    i = i + (i >>> 4) & 0x0f0f0f0f;
    i = i + (i >>> 8);
    i = i + (i >>> 16);
    return i & 0x3f;
}
```

### Go

> 源码：[3376 Minimum Time to Break Locks I.go](./3376%20Minimum%20Time%20to%20Break%20Locks%20I.go)

```go
// @desc see:https://leetcode.com/problems/minimum-time-to-break-locks-i/description/

func findMinimumTime(strength []int, K int) int {
	n := len(strength)
	f := make([]int, 1<<n)
	for i := range f {
		f[i] = -1
	}
	var dfs func(int) int
	dfs = func(i int) int {
		if i == 1<<n-1 {
			return 0
		}
		if f[i] != -1 {
			return f[i]
		}
		x := 1 + K*bits.OnesCount(uint(i))
		f[i] = 1 << 30
		for j, s := range strength {
			if i>>j&1 == 0 {
				f[i] = min(f[i], dfs(i|1<<j)+(s+x-1)/x)
			}
		}
		return f[i]
	}
	return dfs(0)
}
```

### Rust

> 源码：[3376 Minimum Time to Break Locks I.rs](./3376%20Minimum%20Time%20to%20Break%20Locks%20I.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-time-to-break-locks-i/description/

impl Solution {
    fn iter_bits(mut x: u8, mut f: impl FnMut(u8)) {
        while x != 0 {
            let bit = x.isolate_lowest_one();

            f(bit);

            x ^= bit;
        }
    }

    pub fn find_minimum_time(strength: Vec<i32>, k: i32) -> i32 {
        let strength = strength.into_iter().map(i32::cast_unsigned).collect::<Vec<_>>();
        let k = k.cast_unsigned();
        let cache = &mut [0_u32; 256][..1 << strength.len()];

        for i in 1..cache.len() {
            let factor = 1 + k * (i.count_ones() - 1);
            let mut cost = u32::MAX;

            Self::iter_bits(i as _, |bit| {
                cost = cost
                    .min(cache[usize::from(i as u8 ^ bit)] + strength[bit.trailing_zeros() as usize].div_ceil(factor));
            });

            cache[i] = cost;
        }

        cache.last().unwrap().cast_signed()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3376](https://leetcode.cn/problems/minimum-time-to-break-locks-i/description/) · [LeetCode #3376](https://leetcode.com/problems/minimum-time-to-break-locks-i/description/)。
