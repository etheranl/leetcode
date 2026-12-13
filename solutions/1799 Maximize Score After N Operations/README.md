# [1799. N 次操作后的最大分数和 (Maximize Score After N Operations)](https://leetcode.cn/problems/maximize-score-after-n-operations/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`位运算`、`数组`、`数学`、`动态规划`、`回溯`、`位掩码`、`数论`
>
> [力扣中文题面](https://leetcode.cn/problems/maximize-score-after-n-operations/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximize-score-after-n-operations/description/) | 源码：[JavaScript](./1799%20Maximize%20Score%20After%20N%20Operations.js) · [Go](./1799%20Maximize%20Score%20After%20N%20Operations.go) · [Rust](./1799%20Maximize%20Score%20After%20N%20Operations.rs)

## 题目描述

<p>给你 <code>nums</code> ，它是一个大小为 <code>2 * n</code> 的正整数数组。你必须对这个数组执行 <code>n</code> 次操作。</p>

<p>在第 <code>i</code> 次操作时（操作编号从 <strong>1</strong> 开始），你需要：</p>

<ul>
	<li>选择两个元素 <code>x</code> 和 <code>y</code> 。</li>
	<li>获得分数 <code>i * gcd(x, y)</code> 。</li>
	<li>将 <code>x</code> 和 <code>y</code> 从 <code>nums</code> 中删除。</li>
</ul>

<p>请你返回 <code>n</code> 次操作后你能获得的分数和最大为多少。</p>

<p>函数 <code>gcd(x, y)</code> 是 <code>x</code> 和 <code>y</code> 的最大公约数。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre><b>输入：</b>nums = [1,2]
<b>输出：</b>1
<b>解释：</b>最优操作是：
(1 * gcd(1, 2)) = 1
</pre>

<p><strong>示例 2：</strong></p>

<pre><b>输入：</b>nums = [3,4,6,8]
<b>输出：</b>11
<b>解释：</b>最优操作是：
(1 * gcd(3, 6)) + (2 * gcd(4, 8)) = 3 + 8 = 11
</pre>

<p><strong>示例 3：</strong></p>

<pre><b>输入：</b>nums = [1,2,3,4,5,6]
<b>输出：</b>14
<b>解释：</b>最优操作是：
(1 * gcd(1, 5)) + (2 * gcd(2, 4)) + (3 * gcd(3, 6)) = 1 + 4 + 9 = 14
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 7</code></li>
	<li><code>nums.length == 2 * n</code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>6</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：状态压缩 + 动态规划

> **思考**
>
> 每次选两个剩余数，第 $i$ 次得分 $i\cdot\gcd$。 $n\le 7$ 故 $m=2n\le 14$，可用子集 DP 枚举配对顺序。
>
> 预处理两两 $\gcd$。 $f[k]$ 表示用掉掩码 $k$ 中元素的最大得分；仅当已用个数为偶数时，枚举一对 $i,j$ 从 $k$ 去掉它们并加上 $\textit{cnt}/2\cdot g[i][j]$。
>
> 全部用完的 $f[2^m-1]$ 即为答案。

我们可以先预处理得到数组 $\textit{nums}$ 中任意两个数的最大公约数，存储在二维数组 $g$ 中，其中 $g[i][j]$ 表示 $\textit{nums}[i]$ 和 $\textit{nums}[j]$ 的最大公约数。

然后定义 $f[k]$ 表示当前操作后的状态为 $k$ 时，可以获得的最大分数和。假设 $m$ 为数组 $\textit{nums}$ 中的元素个数，那么状态一共有 $2^m$ 种，即 $k$ 的取值范围为 $[0, 2^m - 1]$。

从小到大枚举所有状态，对于每个状态 $k$，先判断此状态的二进制位中 $1$ 的个数 $\textit{cnt}$ 是否为偶数，是则进行如下操作：

枚举 $k$ 中二进制位为 1 的位置，假设为 $i$ 和 $j$，则 $i$ 和 $j$ 两个位置的元素可以进行一次操作，此时可以获得的分数为 $\frac{\textit{cnt}}{2} \times g[i][j]$，更新 $f[k]$ 的最大值。

最终答案即为 $f[2^m - 1]$。

时间复杂度 $O(2^m m^2)$，空间复杂度 $O(2^m)$。其中 $m$ 为数组 $\textit{nums}$ 中的元素个数。

## Solution Explanation (English)

### Solution 1: State Compression + Dynamic Programming

> **Thinking**
>
> Each move picks two remaining numbers and scores $i\cdot\gcd$ on the $i$-th move. $n\le 7$ so $m=2n\le 14$, and subset DP can try pairings.
>
> Precompute pairwise $\gcd$. $f[k]$ is the best score using the elements in mask $k$. When the popcount is even, try removing a pair $i,j$ and add $\textit{cnt}/2\cdot g[i][j]$.
>
> The full mask $f[2^m-1]$ is the answer.

We can preprocess to get the greatest common divisor of any two numbers in the array $\textit{nums}$, stored in the two-dimensional array $g$, where $g[i][j]$ represents the greatest common divisor of $\textit{nums}[i]$ and $\textit{nums}[j]$.

Then define $f[k]$ to represent the maximum score that can be obtained when the state after the current operation is $k$. Suppose $m$ is the number of elements in the array $\textit{nums}$, then there are a total of $2^m$ states, that is, the range of $k$ is $[0, 2^m - 1]$.

Enumerate all states from small to large, for each state $k$, first determine whether the number of $1$s in the binary bits of this state $\textit{cnt}$ is even, if so, perform the following operations:

Enumerate the positions where the binary bits in $k$ are 1, suppose they are $i$ and $j$, then the elements at positions $i$ and $j$ can perform one operation, and the score that can be obtained at this time is $\frac{\textit{cnt}}{2} \times g[i][j]$, update the maximum value of $f[k]$.

The final answer is $f[2^m - 1]$.

The time complexity is $O(2^m m^2)$, and the space complexity is $O(2^m)$, where $m$ is the number of elements in the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入长度为 m 的数组 nums"]) --> A["预处理任意两数最大公约数 g[i][j]"]
    A --> B["初始化状压数组 f[0..2^m - 1]"]
    B --> C["从小到大枚举已用状态掩码 k"]
    C --> D{"k 中二进制 1 的个数 cnt 为偶数?"}
    D -->|"是"| E["枚举 k 中成对位置 (i, j)，去掉后加上 (cnt/2)*g[i][j] 转移"]
    D -->|"否"| C
    E --> Z(["返回满状态 f[2^m - 1]"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1799 Maximize Score After N Operations.js](./1799%20Maximize%20Score%20After%20N%20Operations.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximize-score-after-n-operations/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function maxScore(nums) {
    const m = nums.length;
    const f = new Array(1 << m).fill(0);
    const g = new Array(m).fill(0).map(()=>new Array(m).fill(0));
    for(let i = 0; i < m; ++i){
        for(let j = i + 1; j < m; ++j){
            g[i][j] = gcd(nums[i], nums[j]);
        }
    }
    for(let k = 0; k < 1 << m; ++k){
        const cnt = bitCount(k);
        if (cnt % 2 === 0) {
            for(let i = 0; i < m; ++i){
                if (k >> i & 1) {
                    for(let j = i + 1; j < m; ++j){
                        if (k >> j & 1) {
                            const t = f[k ^ 1 << i ^ 1 << j] + ~~(cnt / 2) * g[i][j];
                            f[k] = Math.max(f[k], t);
                        }
                    }
                }
            }
        }
    }
    return f[(1 << m) - 1];
}
function gcd(a, b) {
    return b ? gcd(b, a % b) : a;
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

> 源码：[1799 Maximize Score After N Operations.go](./1799%20Maximize%20Score%20After%20N%20Operations.go)

```go
// @desc see:https://leetcode.com/problems/maximize-score-after-n-operations/description/

func maxScore(nums []int) int {
	m := len(nums)
	g := [14][14]int{}
	for i := 0; i < m; i++ {
		for j := i + 1; j < m; j++ {
			g[i][j] = gcd(nums[i], nums[j])
		}
	}
	f := make([]int, 1<<m)
	for k := 0; k < 1<<m; k++ {
		cnt := bits.OnesCount(uint(k))
		if cnt%2 == 0 {
			for i := 0; i < m; i++ {
				if k>>i&1 == 1 {
					for j := i + 1; j < m; j++ {
						if k>>j&1 == 1 {
							f[k] = max(f[k], f[k^(1<<i)^(1<<j)]+cnt/2*g[i][j])
						}
					}
				}
			}
		}
	}
	return f[1<<m-1]
}

func gcd(a, b int) int {
	if b == 0 {
		return a
	}
	return gcd(b, a%b)
}
```

### Rust

> 源码：[1799 Maximize Score After N Operations.rs](./1799%20Maximize%20Score%20After%20N%20Operations.rs)

```rust
// @desc see:https://leetcode.com/problems/maximize-score-after-n-operations/description/

impl Solution {
    fn gcd(mut x: u32, mut y: u32) -> u32 {
        while y != 0 {
            let z = x % y;

            x = y;
            y = z;
        }

        x
    }

    pub fn max_score(nums: Vec<i32>) -> i32 {
        let nums = nums.into_iter().map(i32::cast_unsigned).collect::<Vec<_>>();
        let n = nums.len();
        let mut cache = vec![0_u32; 1 << n];

        for bits in 3_u16..1 << n {
            let bit_count = bits.count_ones();

            if bit_count % 2 == 0 {
                let i = bit_count / 2;
                let mut max_score = 0;
                let mut x = bits;

                for steps_1 in 1..bit_count {
                    let bit_1 = x.isolate_lowest_one();
                    let mut y = x & (x - 1);

                    for _ in 0..bit_count - steps_1 {
                        let bit_2 = y.isolate_lowest_one();
                        let prev_score = cache[usize::from(bits ^ bit_1 ^ bit_2)];

                        let score = Self::gcd(
                            nums[bit_1.trailing_zeros() as usize],
                            nums[bit_2.trailing_zeros() as usize],
                        ) * i;

                        max_score = max_score.max(prev_score + score);

                        y &= y - 1;
                    }

                    x &= x - 1;
                }

                cache[usize::from(bits)] = max_score;
            }
        }

        *cache.last().unwrap() as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1799](https://leetcode.cn/problems/maximize-score-after-n-operations/description/) · [LeetCode #1799](https://leetcode.com/problems/maximize-score-after-n-operations/description/)。
