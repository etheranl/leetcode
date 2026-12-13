# [403. 青蛙过河 (Frog Jump)](https://leetcode.cn/problems/frog-jump/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/frog-jump/description/) · [LeetCode 英文题面](https://leetcode.com/problems/frog-jump/description/) | 源码：[JavaScript](./403%20Frog%20Jump.js) · [Go](./403%20Frog%20Jump.go) · [Rust](./403%20Frog%20Jump.rs)

## 题目描述

<p>一只青蛙想要过河。 假定河流被等分为若干个单元格，并且在每一个单元格内都有可能放有一块石子（也有可能没有）。 青蛙可以跳上石子，但是不可以跳入水中。</p>

<p>给你石子的位置列表 <code>stones</code>（用单元格序号 <strong>升序</strong> 表示），&nbsp;请判定青蛙能否成功过河（即能否在最后一步跳至最后一块石子上）。开始时，&nbsp;青蛙默认已站在第一块石子上，并可以假定它第一步只能跳跃 <code>1</code> 个单位（即只能从单元格 1 跳至单元格 2 ）。</p>

<p>如果青蛙上一步跳跃了&nbsp;<code>k</code><em>&nbsp;</em>个单位，那么它接下来的跳跃距离只能选择为&nbsp;<code>k - 1</code>、<code>k</code><em>&nbsp;</em>或&nbsp;<code>k + 1</code> 个单位。&nbsp;另请注意，青蛙只能向前方（终点的方向）跳跃。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>stones = [0,1,3,5,6,8,12,17]
<strong>输出：</strong>true
<strong>解释：</strong>青蛙可以成功过河，按照如下方案跳跃：跳 1 个单位到第 2 块石子, 然后跳 2 个单位到第 3 块石子, 接着 跳 2 个单位到第 4 块石子, 然后跳 3 个单位到第 6 块石子, 跳 4 个单位到第 7 块石子, 最后，跳 5 个单位到第 8 个石子（即最后一块石子）。</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>stones = [0,1,2,3,4,8,9,11]
<strong>输出：</strong>false
<strong>解释：</strong>这是因为第 5 和第 6 个石子之间的间距太大，没有可选的方案供青蛙跳跃过去。</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= stones.length &lt;= 2000</code></li>
	<li><code>0 &lt;= stones[i] &lt;= 2<sup>31</sup> - 1</code></li>
	<li><code>stones[0] == 0</code></li>
	<li><code>stones</code>&nbsp;按严格升序排列</li>
</ul>

## 解题思路（中文）

### 方法一：哈希表 + 记忆化搜索

> **思考**
>
> 从每个石子尝试步长 $k-1,k,k+1$，同一「石子 + 上一步距」会被反复走到。 $n\le 1100$，状态 $(i,k)$ 至多 $O(n^2)$ 个。
>
> 用哈希表把坐标映射到下标，记忆化 $\textit{dfs}(i,k)$，只向确实存在的下一石子扩展。先建 $\textit{pos}$，落点查询才是常数时间。

我们用哈希表 $\textit{pos}$ 记录每个石子的下标，接下来设计一个函数 $\textit{dfs}(i, k)$，表示青蛙从第 $i$ 个石子跳跃且上一次跳跃距离为 $k$，如果青蛙能够到达终点，那么函数返回 `true`，否则返回 `false`。

函数 $\textit{dfs}(i, k)$ 的计算过程如下：

如果 $i$ 是最后一个石子的下标，那么青蛙已经到达终点，返回 `true`；

否则，我们需要枚举青蛙接下来的跳跃距离 $j$，其中 $j \in [k-1, k, k+1]$。如果 $j$ 是正数，并且哈希表 $\textit{pos}$ 中存在位置 $\textit{stones}[i] + j$，那么青蛙在第 $i$ 个石子上可以选择跳跃 $j$ 个单位，如果 $\textit{dfs}(\textit{pos}[\textit{stones}[i] + j], j)$ 返回 `true`，那么青蛙可以从第 $i$ 个石子成功跳跃到终点，我们就可以返回 `true`。

枚举结束，说明青蛙在第 $i$ 个石子上无法选择合适的跳跃距离跳到终点，我们就返回 `false`。

为了防止函数 $\textit{dfs}(i, k)$ 中出现重复计算，我们可以使用记忆化搜索，将 $\textit{dfs}(i, k)$ 的结果记录在一个数组 $f$ 中，每当函数 $\textit{dfs}(i, k)$ 返回结果，我们就将 $f[i][k]$ 进行赋值，并在下次遇到 $\textit{dfs}(i, k)$ 时直接返回 $f[i][k]$。

时间复杂度 $O(n^2)$，空间复杂度 $O(n^2)$。其中 $n$ 是石子的数量。

## Solution Explanation (English)

### Solution 1: Hash Table + Memoization

> **Thinking**
>
> Trying jumps of $k-1,k,k+1$ from every stone revisits the same (stone, last jump). With $n\le 1100$ the pair $(i,k)$ has at most $O(n^2)$ states.
>
> Map positions to indices, memoize $\textit{dfs}(i,k)$, and expand only onto stones that exist. The hash table makes the landing test $O(1)$.

We use a hash table $\textit{pos}$ to record the index of each stone. Next, we design a function $\textit{dfs}(i, k)$, which means that the frog jumps from the $i$-th stone and the last jump distance is $k$. If the frog can reach the end, the function returns `true`, otherwise it returns `false`.

The calculation process of function $\textit{dfs}(i, k)$ is as follows:

If $i$ is the index of the last stone, the frog has reached the end, and return `true`;

Otherwise, we need to enumerate the frog's next jump distance $j$, where $j \in [k-1, k, k+1]$. If $j$ is a positive integer and the hash table $\textit{pos}$ exists the position $\textit{stones}[i] + j$, then the frog can choose to jump $j$ units on the $i$-th stone, if $\textit{dfs}(\textit{pos}[\textit{stones}[i] + j], j)$ returns `true`, the frog can successfully jump to the end from the $i$-th stone, and we can return `true`.

The enumeration is over, indicating that the frog cannot choose the appropriate jump distance on the $i$-th stone to jump to the end, so we return `false`.

In order to prevent repeated calculations in the function $\textit{dfs}(i, k)$, we can use memoization, record the result of $\textit{dfs}(i, k)$ in an array $f$, and assign $f[i][k]$ each time the function $\textit{dfs}(i, k)$ returns result, and return $f[i][k]$ directly when encountering $\textit{dfs}(i, k)$ next time.

The time complexity is $O(n^2)$, and the space complexity is $O(n^2)$, where $n$ is the number of stones.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入石子坐标数组 stones"]) --> A["建立坐标到可达步长集合的哈希映射 jumps"]
    A --> B["初始化起点 jumps[0] = {0}，顺序遍历石子 stone"]
    B --> C["遍历到达当前石子的每个上次步长 k"]
    C --> D["枚举下一步长 step ∈ {k - 1, k, k + 1} 且 step 大于 0"]
    D --> E{"目标位置 stone + step 存在石子?"}
    E -->|"是"| F["将 step 加入 jumps[stone + step]"]
    E -->|"否"| D
    F --> Z(["检查终点石子集合是否非空并返回"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[403 Frog Jump.js](./403%20Frog%20Jump.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/frog-jump/description/
 */

/**
 * @param {number[]} stones
 * @return {boolean}
 */
var canCross = function (stones) {
  const jumps = new Map(stones.map((stone) => [stone, new Set()]));
  jumps.get(0).add(0);
  for (const stone of stones) {
    for (const k of jumps.get(stone)) {
      for (const step of [k - 1, k, k + 1]) {
        if (step > 0 && jumps.has(stone + step)) jumps.get(stone + step).add(step);
      }
    }
  }
  return jumps.get(stones[stones.length - 1]).size > 0;
};
```

### Go

> 源码：[403 Frog Jump.go](./403%20Frog%20Jump.go)

```go
// @desc see:https://leetcode.com/problems/frog-jump/description/

func canCross(stones []int) bool {
	n := len(stones)
	f := make([][]int, n)
	pos := map[int]int{}
	for i := range f {
		pos[stones[i]] = i
		f[i] = make([]int, n)
		for j := range f[i] {
			f[i][j] = -1
		}
	}
	var dfs func(int, int) bool
	dfs = func(i, k int) bool {
		if i == n-1 {
			return true
		}
		if f[i][k] != -1 {
			return f[i][k] == 1
		}
		for j := k - 1; j <= k+1; j++ {
			if j > 0 {
				if p, ok := pos[stones[i]+j]; ok {
					if dfs(p, j) {
						f[i][k] = 1
						return true
					}
				}
			}
		}
		f[i][k] = 0
		return false
	}
	return dfs(0, 0)
}
```

### Rust

> 源码：[403 Frog Jump.rs](./403%20Frog%20Jump.rs)

```rust
// @desc see:https://leetcode.com/problems/frog-jump/description/

use std::collections::HashMap;

impl Solution {
    #[allow(dead_code)]
    pub fn can_cross(stones: Vec<i32>) -> bool {
        let n = stones.len();
        let mut record = vec![vec![-1; n]; n];
        let mut pos = HashMap::new();
        for (i, &s) in stones.iter().enumerate() {
            pos.insert(s, i);
        }

        Self::dfs(&mut record, 0, 0, n, &pos, &stones)
    }

    #[allow(dead_code)]
    fn dfs(
        record: &mut Vec<Vec<i32>>,
        i: usize,
        k: usize,
        n: usize,
        pos: &HashMap<i32, usize>,
        stones: &Vec<i32>,
    ) -> bool {
        if i == n - 1 {
            return true;
        }

        if record[i][k] != -1 {
            return record[i][k] == 1;
        }

        let k = k as i32;
        for j in k - 1..=k + 1 {
            if j > 0
                && pos.contains_key(&(stones[i] + j))
                && Self::dfs(record, pos[&(stones[i] + j)], j as usize, n, pos, stones)
            {
                record[i][k as usize] = 1;
                return true;
            }
        }

        record[i][k as usize] = 0;
        false
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #403](https://leetcode.cn/problems/frog-jump/description/) · [LeetCode #403](https://leetcode.com/problems/frog-jump/description/)。
