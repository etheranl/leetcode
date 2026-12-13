# [664. 奇怪的打印机 (Strange Printer)](https://leetcode.cn/problems/strange-printer/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`字符串`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/strange-printer/description/) · [LeetCode 英文题面](https://leetcode.com/problems/strange-printer/description/) | 源码：[JavaScript](./664%20Strange%20Printer.js) · [Go](./664%20Strange%20Printer.go) · [Rust](./664%20Strange%20Printer.rs)

## 题目描述

<p>有台奇怪的打印机有以下两个特殊要求：</p>

<ul>
	<li>打印机每次只能打印由 <strong>同一个字符</strong> 组成的序列。</li>
	<li>每次可以在从起始到结束的任意位置打印新字符，并且会覆盖掉原来已有的字符。</li>
</ul>

<p>给你一个字符串 <code>s</code> ，你的任务是计算这个打印机打印它需要的最少打印次数。</p>
&nbsp;

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>s = "aaabbb"
<strong>输出：</strong>2
<strong>解释：</strong>首先打印 "aaa" 然后打印 "bbb"。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>s = "aba"
<strong>输出：</strong>2
<strong>解释：</strong>首先打印 "aaa" 然后在第二个位置打印 "b" 覆盖掉原来的字符 'a'。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= s.length &lt;= 100</code></li>
	<li><code>s</code> 由小写英文字母组成</li>
</ul>

## 解题思路（中文）

### 方法一：动态规划

> **思考**
>
> 打印机一次可把一段连续位置打成同一字符，求最少次数。长度为 $n\le 100$，区间划分适合 DP。
>
> $f[i][j]$ 为打完 $s[i..j]$ 的最少次数。两端同色则可并入上一次印刷，否则枚举切点。按区间长度递推保证子区间已算出。

我们定义 $f[i][j]$ 表示打印完成区间 $s[i..j]$ 的最少操作数，初始时 $f[i][j]=\infty$，答案为 $f[0][n-1]$，其中 $n$ 是字符串 $s$ 的长度。

考虑 $f[i][j]$，如果 $s[i] = s[j]$，那么我们在打印 $s[i]$ 时可以顺便打印 $s[j]$，这样我们即可忽略字符 $s[j]$，在区间 $s[i+1..j-1]$ 内继续进行打印。如果 $s[i] \neq s[j]$，那么我们需要分别完成该区间的打印，即使用 $s[i..k]$ 和 $s[k+1..j]$，其中 $k \in [i,j)$。于是我们可以列出如下的转移方程：

$$
f[i][j]=
\begin{cases}
1, & \text{if } i=j \\
f[i][j-1], & \text{if } s[i]=s[j] \\
\min_{i \leq k < j} \{f[i][k]+f[k+1][j]\}, & \text{otherwise}
\end{cases}
$$

在枚举时，我们可以从大到小枚举 $i$，从小到大枚举 $j$，这样可以保证在计算 $f[i][j]$ 时，状态 $f[i][j-1]$ 和 $f[i][k]$ 以及 $f[k+1][j]$ 都已经被计算过。

时间复杂度 $O(n^3)$，空间复杂度 $O(n^2)$。其中 $n$ 是字符串 $s$ 的长度。

## Solution Explanation (English)

### Solution 1: Dynamic Programming

> **Thinking**
>
> One print paints a contiguous segment with the same letter. $n\le 100$ suits interval DP.
>
> $f[i][j]$ is the fewest prints for $s[i..j]$. Equal endpoints reuse the last stroke; otherwise try every split. Fill shorter intervals first.

We define $f[i][j]$ as the minimum operations to print $s[i..j]$, with the initial value $f[i][j]=\infty$, and the answer is $f[0][n-1]$, where $n$ is the length of string $s$.

Consider $f[i][j]$, if $s[i] = s[j]$, we can print $s[j]$ when print $s[i]$, so we can ignore $s[j]$ and continue to print $s[i+1..j-1]$. If $s[i] \neq s[j]$, we need to print the substring separately, i.e. $s[i..k]$ and $s[k+1..j]$, where $k \in [i,j)$. So we can have the following transition equation:

$$
f[i][j]=
\begin{cases}
1, & \text{if } i=j \\
f[i][j-1], & \text{if } s[i]=s[j] \\
\min_{i \leq k < j} \{f[i][k]+f[k+1][j]\}, & \text{otherwise}
\end{cases}
$$

We can enumerate $i$ from large to small and $j$ from small to large, so that we can ensure that $f[i][j-1]$, $f[i][k]$ and $f[k+1][j]$ have been calculated when we calculate $f[i][j]$.

The time complexity is $O(n^3)$, and the space complexity is $O(n^2)$, where $n$ is the length of string $s$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入长度为 n 的字符串 s"]) --> A["初始化 DP 表 f[i][i] = 1，其余为无穷大"]
    A --> B["倒序枚举 i，正序枚举 j 大于 i"]
    B --> C{"s[i] == s[j]?"}
    C -->|"是"| D["两端同色合并：f[i][j] = f[i][j - 1]"]
    C -->|"否"| E["枚举分割点 k，取 f[i][k] + f[k+1][j] 最小值"]
    D --> F{"区间全部算完?"}
    E --> F
    F -->|"否"| B
    F -->|"是"| Z(["返回最少打印次数 f[0][n - 1]"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[664 Strange Printer.js](./664%20Strange%20Printer.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/strange-printer/description/
 */

/**
 * @param {string} s
 * @return {number}
 */
function strangePrinter(s) {
    const n = s.length;
    const f = new Array(n).fill(0).map(()=>new Array(n).fill(1 << 30));
    for(let i = n - 1; i >= 0; --i){
        f[i][i] = 1;
        for(let j = i + 1; j < n; ++j){
            if (s[i] === s[j]) {
                f[i][j] = f[i][j - 1];
            } else {
                for(let k = i; k < j; ++k){
                    f[i][j] = Math.min(f[i][j], f[i][k] + f[k + 1][j]);
                }
            }
        }
    }
    return f[0][n - 1];
}
```

### Go

> 源码：[664 Strange Printer.go](./664%20Strange%20Printer.go)

```go
// @desc see:https://leetcode.com/problems/strange-printer/description/

func strangePrinter(s string) int {
	n := len(s)
	f := make([][]int, n)
	for i := range f {
		f[i] = make([]int, n)
		for j := range f[i] {
			f[i][j] = 1 << 30
		}
	}
	for i := n - 1; i >= 0; i-- {
		f[i][i] = 1
		for j := i + 1; j < n; j++ {
			if s[i] == s[j] {
				f[i][j] = f[i][j-1]
			} else {
				for k := i; k < j; k++ {
					f[i][j] = min(f[i][j], f[i][k]+f[k+1][j])
				}
			}
		}
	}
	return f[0][n-1]
}
```

### Rust

> 源码：[664 Strange Printer.rs](./664%20Strange%20Printer.rs)

```rust
// @desc see:https://leetcode.com/problems/strange-printer/description/

struct Cache {
    buffer: Box<[u8]>,
    n: usize,
}

impl Cache {
    fn new(n: usize) -> Self {
        Self {
            buffer: vec![0; (n - 1) * (n - 1)].into_boxed_slice(),
            n: n - 1,
        }
    }

    fn get(&self, length: usize, start: usize) -> u8 {
        if length < 2 {
            length as _
        } else {
            self.buffer[self.n * (length - 2) + start]
        }
    }

    fn set(&mut self, length: usize, start: usize, value: u8) {
        self.buffer[self.n * (length - 2) + start] = value;
    }
}

impl Solution {
    pub fn strange_printer(s: String) -> i32 {
        let mut s = s.into_bytes();

        s.dedup();

        let n = s.len();
        let mut cache = Cache::new(n);

        for length in 2..=n {
            for start in 0..=(n - length) {
                let mut value = cache.get(length - 1, start + 1) + 1;
                let (first, rest) = s[start..start + length].split_first().unwrap();

                for (i, c) in rest.iter().enumerate() {
                    if c == first {
                        value = value.min(cache.get(i, start + 1) + cache.get(length - (i + 1), start + 1 + i));
                    }
                }

                cache.set(length, start, value);
            }
        }

        cache.get(n, 0).into()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #664](https://leetcode.cn/problems/strange-printer/description/) · [LeetCode #664](https://leetcode.com/problems/strange-printer/description/)。
