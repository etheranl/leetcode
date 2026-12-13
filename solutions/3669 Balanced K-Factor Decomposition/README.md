# [3669. K 因数分解 (Balanced K-Factor Decomposition)](https://leetcode.cn/problems/balanced-k-factor-decomposition/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数学`、`回溯`、`数论`
>
> [力扣中文题面](https://leetcode.cn/problems/balanced-k-factor-decomposition/description/) · [LeetCode 英文题面](https://leetcode.com/problems/balanced-k-factor-decomposition/description/) | 源码：[JavaScript](./3669%20Balanced%20K-Factor%20Decomposition.js) · [Go](./3669%20Balanced%20K-Factor%20Decomposition.go) · [Rust](./3669%20Balanced%20K-Factor%20Decomposition.rs)

## 题目描述

<p>给你两个整数 <code>n</code> 和 <code>k</code>。</p>

<p>将数字 <code>n</code> <strong>恰好</strong> 分割成 <code>k</code> 个正整数，使得这些整数的&nbsp;<strong>乘积&nbsp;等于</strong> <code>n</code>。</p>

<p>返回 <strong>任一</strong> 分割方案，使得这些数字中&nbsp;<strong>最大值&nbsp;</strong>和&nbsp;<strong>最小值&nbsp;</strong>之间的差值<strong>&nbsp;最小化</strong>。结果可以以任意顺序返回。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">n = 100, k = 2</span></p>

<p><strong>输出：</strong><span class="example-io">[10,10]</span></p>

<p><strong>解释：</strong></p>

<p>分割方案 <code>[10, 10]</code> 的结果是 <code>10 * 10 = 100</code>，且最大值与最小值的差值为 0，这是最小可能值。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">n = 44, k = 3</span></p>

<p><strong>输出：</strong><span class="example-io">[2,2,11]</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>分割方案 <code>[1, 1, 44]</code> 的差值为 43</li>
	<li>分割方案 <code>[1, 2, 22]</code> 的差值为 21</li>
	<li>分割方案 <code>[1, 4, 11]</code> 的差值为 10</li>
	<li>分割方案 <code>[2, 2, 11]</code> 的差值为 9</li>
</ul>

<p>因此，<code>[2, 2, 11]</code> 是最优分割方案，其差值最小，为 9。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>4 &lt;= n &lt;= 10<sup>5</sup></code></li>
	<li><code>2 &lt;= k &lt;= 5</code></li>
	<li><code>k</code> 严格小于 <code>n</code> 的正因数的总数。</li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 把 $n$ 拆成 $k$ 个正因数之积，使最大数与最小数之差最小。 $k\le 5$、 $n\le 10^5$，可预处理每个数的因数表后搜索。
>
> $\textit{dfs}(i,x,mi,mx)$ 表示还要选 $i$ 个数、当前剩余为 $x$。枚举 $x$ 的因数 $y$ 写入路径，递归 $x/y$。
>
> 当 $i=0$ 时用最后的 $x$ 更新极差。记录极差最小的一条路径。因数预筛使每个剩余值的分支为 $O(\sigma(x))$。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Factor $n$ into $k$ positive integers while minimizing the gap between the largest and the smallest. $k\le 5$ and $n\le 10^5$ allow a factor table and a search.
>
> $\textit{dfs}(i,x,mi,mx)$ still needs $i$ factors and the remaining product is $x$. Try each factor $y$ of $x$ and recurse on $x/y$.
>
> When $i=0$, the last $x$ updates the gap. Keep the path with the smallest gap. The sieve makes every remaining value branch on $O(\sigma(x))$ factors.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 n 与因数个数 k"]) --> A["预处理 1..10^5 每个数的全部正因数表 g"]
    A --> B["回溯 dfs(剩余个数 i, 剩余积 x, 当前极值 mi, mx)"]
    B --> C{"剩余个数 i 等于 0?"}
    C -->|"是"| D["用末尾因子 x 更新极差并刷新最优路径"]
    C -->|"否"| E["枚举 g[x] 的因数 y 写入路径并递归 x / y"]
    E --> B
    D --> Z(["搜索结束返回极差最小的分解"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3669 Balanced K-Factor Decomposition.js](./3669%20Balanced%20K-Factor%20Decomposition.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/balanced-k-factor-decomposition/description/
 */

const MX = 100001;
const g = Array.from({
    length: MX
}, ()=>[]);
for(let i = 1; i < MX; i++){
    for(let j = i; j < MX; j += i){
        g[j].push(i);
    }
}
/**
 * @param {number} n
 * @param {number} k
 * @return {number[]}
 */
function minDifference(n, k) {
    let cur = Number.MAX_SAFE_INTEGER;
    let ans = null;
    const path = Array(k).fill(0);
    function dfs(i, x, mi, mx) {
        if (i === 0) {
            const d = Math.max(mx, x) - Math.min(mi, x);
            if (d < cur) {
                cur = d;
                path[i] = x;
                ans = [
                    ...path
                ];
            }
            return;
        }
        for (const y of g[x]){
            path[i] = y;
            dfs(i - 1, Math.floor(x / y), Math.min(mi, y), Math.max(mx, y));
        }
    }
    dfs(k - 1, n, Number.MAX_SAFE_INTEGER, 0);
    return ans ?? [];
}
```

### Go

> 源码：[3669 Balanced K-Factor Decomposition.go](./3669%20Balanced%20K-Factor%20Decomposition.go)

```go
// @desc see:https://leetcode.com/problems/balanced-k-factor-decomposition/description/

const MX = 100001

var g [][]int

func init() {
	g = make([][]int, MX)
	for i := 1; i < MX; i++ {
		for j := i; j < MX; j += i {
			g[j] = append(g[j], i)
		}
	}
}

var (
	cur  int
	ans  []int
	path []int
)

func minDifference(n int, k int) []int {
	cur = math.MaxInt32
	ans = nil
	path = make([]int, k)
	dfs(k-1, n, math.MaxInt32, 0)
	return ans
}

func dfs(i, x, mi, mx int) {
	if i == 0 {
		d := max(mx, x) - min(mi, x)
		if d < cur {
			cur = d
			path[i] = x
			ans = slices.Clone(path)
		}
		return
	}
	for _, y := range g[x] {
		path[i] = y
		dfs(i-1, x/y, min(mi, y), max(mx, y))
	}
}
```

### Rust

> 源码：[3669 Balanced K-Factor Decomposition.rs](./3669%20Balanced%20K-Factor%20Decomposition.rs)

```rust
// @desc see:https://leetcode.com/problems/balanced-k-factor-decomposition/description/

impl Solution {
    pub fn min_difference(n: i32, k: i32) -> Vec<i32> {
        let mut divs = Vec::new();
        let mut d = 1;
        while d * d <= n {
            if n % d == 0 {
                divs.push(d);
                if d * d != n {
                    divs.push(n / d);
                }
            }
            d += 1;
        }
        divs.sort_unstable();

        let ku = k as usize;
        let mut cur = i32::MAX;
        let mut ans = Vec::new();
        let mut path = vec![0i32; ku];

        fn dfs(
            idx: usize,
            rem: usize,
            x: i32,
            prev_idx: usize,
            mi: i32,
            mx: i32,
            divs: &[i32],
            cur: &mut i32,
            path: &mut [i32],
            ans: &mut Vec<i32>,
        ) {
            if rem == 1 {
                let d = mx.max(x) - mi.min(x);
                if d < *cur {
                    *cur = d;
                    path[idx] = x;
                    *ans = path.to_vec();
                }
                return;
            }
            for j in prev_idx..divs.len() {
                let y = divs[j];
                let mut pow = 1i64;
                let mut overflow = false;
                for _ in 0..rem {
                    match pow.checked_mul(y as i64) {
                        Some(v) if v <= x as i64 => pow = v,
                        _ => {
                            overflow = true;
                            break;
                        }
                    }
                }
                if overflow {
                    break;
                }
                if x % y == 0 {
                    path[idx] = y;
                    dfs(
                        idx + 1,
                        rem - 1,
                        x / y,
                        j,
                        mi.min(y),
                        mx.max(y),
                        divs,
                        cur,
                        path,
                        ans,
                    );
                }
            }
        }

        dfs(0, ku, n, 0, i32::MAX, 0, &divs, &mut cur, &mut path, &mut ans);
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3669](https://leetcode.cn/problems/balanced-k-factor-decomposition/description/) · [LeetCode #3669](https://leetcode.com/problems/balanced-k-factor-decomposition/description/)。
