# [1449. 数位成本和为目标值的最大数字 (Form Largest Integer With Digits That Add up to Target)](https://leetcode.cn/problems/form-largest-integer-with-digits-that-add-up-to-target/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`动态规划`、`背包问题`、`完全背包`
>
> [力扣中文题面](https://leetcode.cn/problems/form-largest-integer-with-digits-that-add-up-to-target/description/) · [LeetCode 英文题面](https://leetcode.com/problems/form-largest-integer-with-digits-that-add-up-to-target/description/) | 源码：[JavaScript](./1449%20Form%20Largest%20Integer%20With%20Digits%20That%20Add%20up%20to%20Target.js) · [Go](./1449%20Form%20Largest%20Integer%20With%20Digits%20That%20Add%20up%20to%20Target.go) · [Rust](./1449%20Form%20Largest%20Integer%20With%20Digits%20That%20Add%20up%20to%20Target.rs)

## 题目描述

<p>给你一个整数数组 <code>cost</code> 和一个整数 <code>target</code> 。请你返回满足如下规则可以得到的 <strong>最大</strong> 整数：</p>

<ul>
	<li>给当前结果添加一个数位（<code>i + 1</code>）的成本为 <code>cost[i]</code> （<code>cost</code> 数组下标从 0 开始）。</li>
	<li>总成本必须恰好等于 <code>target</code> 。</li>
	<li>添加的数位中没有数字 0 。</li>
</ul>

<p>由于答案可能会很大，请你以字符串形式返回。</p>

<p>如果按照上述要求无法得到任何整数，请你返回 "0" 。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>cost = [4,3,2,5,6,7,2,5,5], target = 9
<strong>输出：</strong>"7772"
<strong>解释：</strong>添加数位 '7' 的成本为 2 ，添加数位 '2' 的成本为 3 。所以 "7772" 的代价为 2*3+ 3*1 = 9 。 "977" 也是满足要求的数字，但 "7772" 是较大的数字。
<strong> 数字     成本</strong>
  1  ->   4
  2  ->   3
  3  ->   2
  4  ->   5
  5  ->   6
  6  ->   7
  7  ->   2
  8  ->   5
  9  ->   5
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>cost = [7,6,5,5,5,6,8,7,8], target = 12
<strong>输出：</strong>"85"
<strong>解释：</strong>添加数位 '8' 的成本是 7 ，添加数位 '5' 的成本是 5 。"85" 的成本为 7 + 5 = 12 。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>cost = [2,4,6,2,4,6,4,4,4], target = 5
<strong>输出：</strong>"0"
<strong>解释：</strong>总成本是 target 的条件下，无法生成任何整数。
</pre>

<p><strong>示例 4：</strong></p>

<pre>
<strong>输入：</strong>cost = [6,10,15,40,40,40,40,40,40], target = 47
<strong>输出：</strong>"32211"
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>cost.length == 9</code></li>
	<li><code>1 <= cost[i] <= 5000</code></li>
	<li><code>1 <= target <= 5000</code></li>
</ul>

## 解题思路（中文）

### 方法一：动态规划（背包问题）

> **思考**
>
> 数位 $1$～ $9$ 各有花费，可重复使用，目标和为 $\textit{target}$。要字典序最大的整数，应先让位数尽量多，同长度再尽量用大数字。
>
> $f[i][j]$ 为使用前 $i$ 种数位、花费恰为 $j$ 的最大位数，完全背包转移；用 $g[i][j]$ 记录是否选取数字 $i$，以便从大到小回溯。无法凑成则返回 `0`。

我们定义 $f[i][j]$ 表示使用前 $i$ 个数位，花费恰好为 $j$ 的情况下，能够得到的最大位数。初始时， $f[0][0]=0$，其余为 $-\infty$。

考虑 $f[i][j]$，第 $i$ 个数的花费为 $c = \textit{cost}[i-1]$，如果 $j \lt c$，那么我们无法选取第 $i$ 个数位，此时有 $f[i][j]=f[i-1][j]$；否则我们可以选取第 $i$ 个数位，此时有 $f[i][j]=f[i][j-c]+1$。

如果 $f[9][\textit{target}] \lt 0$，那么说明无法得到满足要求的整数，返回 "0" 即可。

否则，我们需要从 $f[9][\textit{target}]$ 开始，倒推出每一位的数字。我们可以使用一个数组 $g[i][j]$ 记录 $f[i][j]$ 的上一个状态，从而倒推出每一位的数字。

具体地，在状态转移时，如果 $j \lt c$，或者 $f[i][j-c]+1 \lt f[i-1][j]$，那么我们不选取第 $i$ 个数位，此时有 $g[i][j]=j$；否则我们选取第 $i$ 个数位，此时有 $g[i][j]=j-c$。

最后，我们定义 $i = 9$, $j = \textit{target}$，从 $g[i][j]$ 开始不断地倒推，如果 $g[i][j]=j$，说明数字 $i$ 没有被选取，我们令 $i = i - 1$；否则说明数字 $i$ 被选取，我们令 $j = g[i][j]$，并将数字 $i$ 加入答案中。重复上述操作，直到 $i = 0$。

时间复杂度 $O(mn)$，空间复杂度 $O(mn)$。其中 $m$ 和 $n$ 分别为数组 $\textit{cost}$ 和 $\textit{target}$ 的长度。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Digits $1$– $9$ have costs and may be reused to reach `target`. The lexicographically largest integer first maximizes length, then prefers larger digits.
>
> $f[i][j]$ is the maximum length using the first $i$ digits and exact cost $j$ (unbounded knapsack). $g[i][j]$ records whether digit $i$ was taken so we can reconstruct from $9$ downward. Impossible yields `0`.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数字成本 cost 与目标 target"]) --> A["完全背包求前 i 种数字凑成本 j 的最大位数 f[i][j]"]
    A --> B["同时在转移路径表 g[i][j] 记录是否选取数字 i"]
    B --> C{"f[9][target] ≤ 0（无法凑成）?"}
    C -->|"是"| D(["返回字符串 '0'"])
    C -->|"否"| E["从大数位 i = 9 到 1 逆推路径 g[i][j] 拼接数字"]
    E --> F["若选取则追加字符 i 并扣减成本 j = j - cost[i-1]"]
    F --> Z(["返回构造出的最大整数串"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1449 Form Largest Integer With Digits That Add up to Target.js](./1449%20Form%20Largest%20Integer%20With%20Digits%20That%20Add%20up%20to%20Target.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/form-largest-integer-with-digits-that-add-up-to-target/description/
 */

/**
 * @param {number[]} cost
 * @param {number} target
 * @return {string}
 */
function largestNumber(cost, target) {
    const inf = 1 << 30;
    const f = Array(10).fill(0).map(()=>Array(target + 1).fill(-inf));
    const g = Array(10).fill(0).map(()=>Array(target + 1).fill(0));
    f[0][0] = 0;
    for(let i = 1; i <= 9; ++i){
        const c = cost[i - 1];
        for(let j = 0; j <= target; ++j){
            if (j < c || f[i][j - c] + 1 < f[i - 1][j]) {
                f[i][j] = f[i - 1][j];
                g[i][j] = j;
            } else {
                f[i][j] = f[i][j - c] + 1;
                g[i][j] = j - c;
            }
        }
    }
    if (f[9][target] < 0) {
        return '0';
    }
    const ans = [];
    for(let i = 9, j = target; i;){
        if (g[i][j] === j) {
            --i;
        } else {
            ans.push(i);
            j = g[i][j];
        }
    }
    return ans.join('');
}
```

### Go

> 源码：[1449 Form Largest Integer With Digits That Add up to Target.go](./1449%20Form%20Largest%20Integer%20With%20Digits%20That%20Add%20up%20to%20Target.go)

```go
// @desc see:https://leetcode.com/problems/form-largest-integer-with-digits-that-add-up-to-target/description/

func largestNumber(cost []int, target int) string {
	const inf = 1 << 30
	f := make([][]int, 10)
	g := make([][]int, 10)
	for i := range f {
		f[i] = make([]int, target+1)
		g[i] = make([]int, target+1)
		for j := range f[i] {
			f[i][j] = -inf
		}
	}
	f[0][0] = 0
	for i := 1; i <= 9; i++ {
		c := cost[i-1]
		for j := 0; j <= target; j++ {
			if j < c || f[i][j-c]+1 < f[i-1][j] {
				f[i][j] = f[i-1][j]
				g[i][j] = j
			} else {
				f[i][j] = f[i][j-c] + 1
				g[i][j] = j - c
			}
		}
	}
	if f[9][target] < 0 {
		return "0"
	}
	ans := []byte{}
	for i, j := 9, target; i > 0; {
		if g[i][j] == j {
			i--
		} else {
			ans = append(ans, '0'+byte(i))
			j = g[i][j]
		}
	}
	return string(ans)
}
```

### Rust

> 源码：[1449 Form Largest Integer With Digits That Add up to Target.rs](./1449%20Form%20Largest%20Integer%20With%20Digits%20That%20Add%20up%20to%20Target.rs)

```rust
// @desc see:https://leetcode.com/problems/form-largest-integer-with-digits-that-add-up-to-target/description/

impl Solution {
    pub fn largest_number(cost: Vec<i32>, target: i32) -> String {
        let cost: &[_; 9] = cost.as_slice().try_into().ok().unwrap();
        let mut target = target.cast_unsigned() as usize;
        let mut cache = vec![(0_u16, 0_u16); target + 1].into_boxed_slice();

        cache[0].0 = u16::MAX;

        for current_cost in 1..=target {
            cache[current_cost] = cost
                .iter()
                .enumerate()
                .filter_map(|(i, &digit_cost)| {
                    let prev_length = cache.get(current_cost.wrapping_sub(digit_cost.cast_unsigned() as _))?.1;

                    (prev_length != u16::MAX).then_some((i, prev_length))
                })
                .max_by_key(|&(_, prev_length)| prev_length)
                .map_or((u16::MAX, u16::MAX), |(i, length)| (i as _, length + 1));
        }

        let mut node = cache[target];

        if node.1 == u16::MAX {
            String::from("0")
        } else {
            let mut result = Vec::with_capacity(usize::from(node.1));

            loop {
                result.push(b'1' + node.0 as u8);

                target -= cost[usize::from(node.0)].cast_unsigned() as usize;

                if target == 0 {
                    break;
                }

                node = cache[target];
            }

            String::from_utf8(result).unwrap()
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1449](https://leetcode.cn/problems/form-largest-integer-with-digits-that-add-up-to-target/description/) · [LeetCode #1449](https://leetcode.com/problems/form-largest-integer-with-digits-that-add-up-to-target/description/)。
