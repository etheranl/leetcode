# [2209. 用地毯覆盖后的最少白色砖块 (Minimum White Tiles After Covering With Carpets)](https://leetcode.cn/problems/minimum-white-tiles-after-covering-with-carpets/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`字符串`、`动态规划`、`前缀和`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-white-tiles-after-covering-with-carpets/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-white-tiles-after-covering-with-carpets/description/) | 源码：[JavaScript](./2209%20Minimum%20White%20Tiles%20After%20Covering%20With%20Carpets.js) · [Go](./2209%20Minimum%20White%20Tiles%20After%20Covering%20With%20Carpets.go) · [Rust](./2209%20Minimum%20White%20Tiles%20After%20Covering%20With%20Carpets.rs)

## 题目描述

<p>给你一个下标从<strong>&nbsp;0</strong>&nbsp;开始的 <strong>二进制</strong>&nbsp;字符串&nbsp;<code>floor</code>&nbsp;，它表示地板上砖块的颜色。</p>

<ul>
	<li><code>floor[i] = '0'</code>&nbsp;表示地板上第&nbsp;<code>i</code>&nbsp;块砖块的颜色是 <strong>黑色</strong>&nbsp;。</li>
	<li><code>floor[i] = '1'</code>&nbsp;表示地板上第&nbsp;<code>i</code>&nbsp;块砖块的颜色是 <strong>白色</strong>&nbsp;。</li>
</ul>

<p>同时给你&nbsp;<code>numCarpets</code> 和&nbsp;<code>carpetLen</code>&nbsp;。你有&nbsp;<code>numCarpets</code>&nbsp;条&nbsp;<strong>黑色</strong>&nbsp;的地毯，每一条&nbsp;<strong>黑色</strong>&nbsp;的地毯长度都为&nbsp;<code>carpetLen</code>&nbsp;块砖块。请你使用这些地毯去覆盖砖块，使得未被覆盖的剩余 <strong>白色</strong>&nbsp;砖块的数目 <strong>最小</strong>&nbsp;。地毯相互之间可以覆盖。</p>

<p>请你返回没被覆盖的白色砖块的 <strong>最少</strong>&nbsp;数目。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img alt="" src="./images/ex1-1.png" style="width: 400px; height: 73px;"></p>

<pre><b>输入：</b>floor = "10110101", numCarpets = 2, carpetLen = 2
<b>输出：</b>2
<b>解释：</b>
上图展示了剩余 2 块白色砖块的方案。
没有其他方案可以使未被覆盖的白色砖块少于 2 块。
</pre>

<p><strong>示例 2：</strong></p>

<p><img alt="" src="./images/ex2.png" style="width: 353px; height: 123px;"></p>

<pre><b>输入：</b>floor = "11111", numCarpets = 2, carpetLen = 3
<b>输出：</b>0
<b>解释：</b>
上图展示了所有白色砖块都被覆盖的一种方案。
注意，地毯相互之间可以覆盖。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= carpetLen &lt;= floor.length &lt;= 1000</code></li>
	<li><code>floor[i]</code> 要么是&nbsp;<code>'0'</code>&nbsp;，要么是&nbsp;<code>'1'</code>&nbsp;。</li>
	<li><code>1 &lt;= numCarpets &lt;= 1000</code></li>
</ul>

## 解题思路（中文）

### 方法一：记忆化搜索

> **思考**
>
> 有 $m$ 条长度为 $L$ 的地毯，要盖住尽量多的白砖。若枚举每条地毯的起点，方案数为指数级， $n, m \le 10^3$ 不可行。地毯互不要求重叠方式固定，决策可以按砖块从左到右进行。
>
> 定义 $\textit{dfs}(i, j)$ 为从下标 $i$ 起、还剩 $j$ 条地毯时最少未被覆盖的白砖。黑砖无需覆盖，直接跳到 $i+1$；没有地毯时，剩余白砖数等于前缀和之差 $s[n]-s[i]$；白砖则可选择不盖（答案加 $1$ 并前进一格）或盖上（跳过 $L$ 格并消耗一条地毯）。
>
> 状态数为 $O(nm)$，每个状态常数转移，记忆化后即可在约束内求出 $\textit{dfs}(0, m)$。

我们设计一个函数 $\textit{dfs}(i, j)$ 表示从下标 $i$ 开始，使用 $j$ 条地毯，最少有多少个白色砖块没有被覆盖。答案即为 $\textit{dfs}(0, \textit{numCarpets})$。

对于下标 $i$，我们分情况讨论：

- 如果 $i \ge n$，说明已经覆盖完所有砖块，返回 $0$；
- 如果 $\textit{floor}[i] = 0$，则不需要使用地毯，直接跳过即可，即 $\textit{dfs}(i, j) = \textit{dfs}(i + 1, j)$；
- 如果 $j = 0$，那么我们可以直接利用前缀和数组 $s$ 计算出剩余未被覆盖的白色砖块的数目，即 $\textit{dfs}(i, j) = s[n] - s[i]$；
- 如果 $\textit{floor}[i] = 1$，那么我们可以选择使用地毯覆盖，也可以选择不使用地毯覆盖，取两者的最小值即可，即 $\textit{dfs}(i, j) = \min(\textit{dfs}(i + 1, j), \textit{dfs}(i + \textit{carpetLen}, j - 1))$。

记忆化搜索即可。

时间复杂度 $O(nm)$，空间复杂度 $O(nm)$。其中 $n$ 和 $m$ 分别为字符串 $\textit{floor}$ 的长度和 $\textit{numCarpets}$ 的值。

## Solution Explanation (English)

### Solution 1: Memoization Search

> **Thinking**
>
> We have $m$ carpets of length $L$ and want as few uncovered white tiles as possible. Enumerating placements is exponential; $n, m \le 10^3$ forbids that. Decisions can be made left to right.
>
> Let $\textit{dfs}(i, j)$ be the fewest uncovered white tiles from index $i$ with $j$ carpets left. A black tile is skipped. With no carpet left, the remainder is the prefix-sum difference $s[n]-s[i]$. On a white tile we either leave it ($1 + \textit{dfs}(i+1, j)$) or cover it ($\textit{dfs}(i+L, j-1)$).
>
> There are $O(nm)$ states and constant work each; memoization yields $\textit{dfs}(0, m)$.

We design a function $\textit{dfs}(i, j)$ to represent the minimum number of white tiles that are not covered starting from index $i$ using $j$ carpets. The answer is $\textit{dfs}(0, \textit{numCarpets})$.

For index $i$, we discuss the following cases:

- If $i \ge n$, it means all tiles have been covered, return $0$;
- If $\textit{floor}[i] = 0$, then we do not need to use a carpet, just skip it, i.e., $\textit{dfs}(i, j) = \textit{dfs}(i + 1, j)$;
- If $j = 0$, then we can directly use the prefix sum array $s$ to calculate the number of remaining uncovered white tiles, i.e., $\textit{dfs}(i, j) = s[n] - s[i]$;
- If $\textit{floor}[i] = 1$, then we can choose to use a carpet or not, and take the minimum of the two, i.e., $\textit{dfs}(i, j) = \min(\textit{dfs}(i + 1, j), \textit{dfs}(i + \textit{carpetLen}, j - 1))$.

We use memoization search to solve this problem.

The time complexity is $O(nm)$, and the space complexity is $O(nm)$, where $n$ and $m$ are the length of the string $\textit{floor}$ and the value of $\textit{numCarpets}$, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入地砖 floor、numCarpets 与 carpetLen"]) --> A["预处理白色砖块前缀和 s，初始化记忆化表 f"]
    A --> B{"i ≥ n 或剩余地毯 j = 0?"}
    B -->|"是"| C(["返回 0 或剩余白砖前缀和差 s[n] - s[i]"])
    B -->|"否"| D{"floor[i] 为黑砖 '0'?"}
    D -->|"是"| E["直接递归转移 dfs(i + 1, j)"]
    D -->|"否"| F["取不盖 1 + dfs(i + 1, j) 与覆盖 dfs(i + L, j - 1) 最小值"]
    E --> Z(["返回最少未覆盖白砖数"])
    F --> Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2209 Minimum White Tiles After Covering With Carpets.js](./2209%20Minimum%20White%20Tiles%20After%20Covering%20With%20Carpets.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-white-tiles-after-covering-with-carpets/description/
 */

/**
 * @param {string} floor
 * @param {number} numCarpets
 * @param {number} carpetLen
 * @return {number}
 */
function minimumWhiteTiles(floor, numCarpets, carpetLen) {
    const n = floor.length;
    const f = Array.from({
        length: n
    }, ()=>Array(numCarpets + 1).fill(-1));
    const s = Array(n + 1).fill(0);
    for(let i = 0; i < n; ++i){
        s[i + 1] = s[i] + (floor[i] === '1' ? 1 : 0);
    }
    const dfs = (i, j)=>{
        if (i >= n) {
            return 0;
        }
        if (j === 0) {
            return s[n] - s[i];
        }
        if (f[i][j] !== -1) {
            return f[i][j];
        }
        if (s[i + 1] === s[i]) {
            return dfs(i + 1, j);
        }
        const ans = Math.min(1 + dfs(i + 1, j), dfs(i + carpetLen, j - 1));
        f[i][j] = ans;
        return ans;
    };
    return dfs(0, numCarpets);
}
```

### Go

> 源码：[2209 Minimum White Tiles After Covering With Carpets.go](./2209%20Minimum%20White%20Tiles%20After%20Covering%20With%20Carpets.go)

```go
// @desc see:https://leetcode.com/problems/minimum-white-tiles-after-covering-with-carpets/description/

func minimumWhiteTiles(floor string, numCarpets int, carpetLen int) int {
	n := len(floor)
	f := make([][]int, n)
	for i := range f {
		f[i] = make([]int, numCarpets+1)
		for j := range f[i] {
			f[i][j] = -1
		}
	}
	s := make([]int, n+1)
	for i, c := range floor {
		s[i+1] = s[i] + int(c-'0')
	}
	var dfs func(i, j int) int
	dfs = func(i, j int) int {
		if i >= n {
			return 0
		}
		if j == 0 {
			return s[n] - s[i]
		}
		if f[i][j] != -1 {
			return f[i][j]
		}
		if s[i+1] == s[i] {
			return dfs(i+1, j)
		}
		ans := min(1+dfs(i+1, j), dfs(i+carpetLen, j-1))
		f[i][j] = ans
		return ans
	}
	return dfs(0, numCarpets)
}
```

### Rust

> 源码：[2209 Minimum White Tiles After Covering With Carpets.rs](./2209%20Minimum%20White%20Tiles%20After%20Covering%20With%20Carpets.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-white-tiles-after-covering-with-carpets/description/

impl Solution {
    pub fn minimum_white_tiles(floor: String, num_carpets: i32, carpet_len: i32) -> i32 {
        let n = floor.len();
        let a: Vec<u8> = floor.bytes().collect();
        let m = num_carpets as usize;
        let k = carpet_len as usize;

        let mut s = vec![0i32; n + 1];
        for i in 0..n {
            s[i + 1] = s[i] + if a[i] == b'1' { 1 } else { 0 };
        }

        let mut f = vec![vec![-1; m + 1]; n];

        fn dfs(
            i: usize,
            j: usize,
            n: usize,
            k: usize,
            s: &Vec<i32>,
            f: &mut Vec<Vec<i32>>,
            a: &Vec<u8>,
        ) -> i32 {
            if i >= n {
                return 0;
            }
            if j == 0 {
                return s[n] - s[i];
            }
            if f[i][j] != -1 {
                return f[i][j];
            }

            if s[i + 1] == s[i] {
                let v = dfs(i + 1, j, n, k, s, f, a);
                f[i][j] = v;
                return v;
            }

            let t1 = 1 + dfs(i + 1, j, n, k, s, f, a);
            let ni = i + k;
            let t2 = dfs(ni, j - 1, n, k, s, f, a);

            let t = t1.min(t2);
            f[i][j] = t;
            t
        }

        dfs(0, m, n, k, &s, &mut f, &a)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2209](https://leetcode.cn/problems/minimum-white-tiles-after-covering-with-carpets/description/) · [LeetCode #2209](https://leetcode.com/problems/minimum-white-tiles-after-covering-with-carpets/description/)。
