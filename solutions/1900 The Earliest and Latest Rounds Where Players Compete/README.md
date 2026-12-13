# [1900. 最佳运动员的比拼回合 (The Earliest and Latest Rounds Where Players Compete)](https://leetcode.cn/problems/the-earliest-and-latest-rounds-where-players-compete/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`记忆化`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/the-earliest-and-latest-rounds-where-players-compete/description/) · [LeetCode 英文题面](https://leetcode.com/problems/the-earliest-and-latest-rounds-where-players-compete/description/) | 源码：[JavaScript](./1900%20The%20Earliest%20and%20Latest%20Rounds%20Where%20Players%20Compete.js) · [Go](./1900%20The%20Earliest%20and%20Latest%20Rounds%20Where%20Players%20Compete.go) · [Rust](./1900%20The%20Earliest%20and%20Latest%20Rounds%20Where%20Players%20Compete.rs)

## 题目描述

<p><code>n</code> 名运动员参与一场锦标赛，所有运动员站成一排，并根据 <strong>最开始的</strong> 站位从 <code>1</code> 到 <code>n</code> 编号（运动员 <code>1</code> 是这一排中的第一个运动员，运动员 <code>2</code> 是第二个运动员，依此类推）。</p>

<p>锦标赛由多个回合组成（从回合 <code>1</code> 开始）。每一回合中，这一排从前往后数的第 <code>i</code> 名运动员需要与从后往前数的第 <code>i</code> 名运动员比拼，获胜者将会进入下一回合。如果当前回合中运动员数目为奇数，那么中间那位运动员将轮空晋级下一回合。</p>

<ul>
	<li>例如，当前回合中，运动员 <code>1, 2, 4, 6, 7</code> 站成一排
    <ul>
    	<li>运动员 <code>1</code> 需要和运动员 <code>7</code> 比拼</li>
    	<li>运动员 <code>2</code> 需要和运动员 <code>6</code> 比拼</li>
    	<li>运动员 <code>4</code> 轮空晋级下一回合</li>
    </ul>
    </li>
</ul>

<p>每回合结束后，获胜者将会基于最开始分配给他们的原始顺序（升序）重新排成一排。</p>

<p>编号为 <code>firstPlayer</code> 和 <code>secondPlayer</code> 的运动员是本场锦标赛中的最佳运动员。在他们开始比拼之前，完全可以战胜任何其他运动员。而任意两个其他运动员进行比拼时，其中任意一个都有获胜的可能，因此你可以 <strong>裁定</strong> 谁是这一回合的获胜者。</p>

<p>给你三个整数 <code>n</code>、<code>firstPlayer</code> 和 <code>secondPlayer</code> 。返回一个由两个值组成的整数数组，分别表示两位最佳运动员在本场锦标赛中比拼的 <strong>最早</strong> 回合数和 <strong>最晚</strong> 回合数。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>n = 11, firstPlayer = 2, secondPlayer = 4
<strong>输出：</strong>[3,4]
<strong>解释：</strong>
一种能够产生最早回合数的情景是：
回合 1：1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11
回合 2：2, 3, 4, 5, 6, 11
回合 3：2, 3, 4
一种能够产生最晚回合数的情景是：
回合 1：1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11
回合 2：1, 2, 3, 4, 5, 6
回合 3：1, 2, 4
回合 4：2, 4
</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>n = 5, firstPlayer = 1, secondPlayer = 5
<strong>输出：</strong>[1,1]
<strong>解释：</strong>两名最佳运动员 1 和 5 将会在回合 1 进行比拼。
不存在使他们在其他回合进行比拼的可能。
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= n &lt;= 28</code></li>
	<li><code>1 &lt;= firstPlayer &lt; secondPlayer &lt;= n</code></li>
</ul>

## 解题思路（中文）

### 方法一：记忆化搜索 + 二进制枚举

> **思考**
>
> 若按回合完整模拟淘汰赛，每一轮需在 $\lfloor n/2\rfloor$ 场对决中枚举胜负，状态随剩余人数指数增长，且 $n$ 最大为 $28$，直接搜索难以复用中间结果。
>
> 注意到两名指定选手以外的胜负，只影响下一轮他们的相对名次与剩余人数；一旦两人相遇即可终止。因此状态可压缩为 $(l,r,n)$，即当前序列中两人的下标与总人数。
>
> 为此对前半区用二进制枚举胜者，并强制 $l$、 $r$ 晋级，再按原顺序重编号后递归。记忆化后同一三元组只计算一次，最早与最晚回合分别取最小值与最大值加一。

我们定义一个函数 $\textit{dfs}(l, r, n)$，表示在当前回合中，编号为 $l$ 和 $r$ 的运动员在 $n$ 名运动员中比拼的最早和最晚回合数。

函数 $\textit{dfs}(l, r, n)$ 的执行逻辑如下：

1. 如果 $l + r = n - 1$，说明两名运动员在当前回合中比拼，返回 $[1, 1]$。
2. 如果 $f[l][r][n] \neq 0$，说明之前已经计算过这个状态，直接返回结果。
3. 初始化最早回合数为正无穷大，最晚回合数为负无穷大。
4. 计算当前回合中前半部分的运动员数目 $m = n / 2$。
5. 枚举前半部分的所有可能的胜者组合（使用二进制枚举），对于每一种组合：
    - 根据当前组合确定哪些运动员获胜。
    - 确定当前回合中编号为 $l$ 和 $r$ 的运动员在当前回合中的位置。
    - 统计当前回合中编号为 $l$ 和 $r$ 的运动员在剩余运动员中的位置，记为 $a$ 和 $b$，以及剩余运动员的总数 $c$。
    - 递归调用 $\textit{dfs}(a, b, c)$，获取当前状态的最早和最晚回合数。
    - 更新最早回合数和最晚回合数。
6. 将计算结果存储在 $f[l][r][n]$ 中，并返回最早和最晚回合数。

答案为 $\textit{dfs}(\textit{firstPlayer} - 1, \textit{secondPlayer} - 1, n)$。

## Solution Explanation (English)

### Solution 1: Memoization + Binary Enumeration

> **Thinking**
>
> Simulating every remaining pairing each round branches on $\lfloor n/2\rfloor$ matches. With $n\le 28$ the raw tree is huge and many prefixes share the same leftover order.
>
> Only the two designated players matter for the answer: other outcomes merely change their next-round ranks and the leftover size. The state therefore collapses to $(l,r,n)$.
>
> We binary-enumerate winners in the first half, force $l$ and $r$ to advance, remap survivors in order, and recurse. Memoizing the triple yields the earliest and latest meeting rounds by taking min and max plus one.

We define a function $\textit{dfs}(l, r, n)$, which represents the earliest and latest rounds where players numbered $l$ and $r$ compete among $n$ players in the current round.

The execution logic of function $\textit{dfs}(l, r, n)$ is as follows:

1. If $l + r = n - 1$, it means the two players compete in the current round, return $[1, 1]$.
2. If $f[l][r][n] \neq 0$, it means this state has been calculated before, directly return the result.
3. Initialize the earliest round number as positive infinity and the latest round number as negative infinity.
4. Calculate the number of players in the first half of the current round $m = n / 2$.
5. Enumerate all possible winner combinations of the first half (using binary enumeration), for each combination:
    - Determine which players win based on the current combination.
    - Determine the positions of players numbered $l$ and $r$ in the current round.
    - Count the positions of players numbered $l$ and $r$ among the remaining players, denoted as $a$ and $b$, and the total number of remaining players $c$.
    - Recursively call $\textit{dfs}(a, b, c)$ to get the earliest and latest round numbers for the current state.
    - Update the earliest and latest round numbers.
6. Store the calculation result in $f[l][r][n]$ and return the earliest and latest round numbers.

The answer is $\textit{dfs}(\textit{firstPlayer} - 1, \textit{secondPlayer} - 1, n)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 n, firstPlayer, secondPlayer"]) --> A["调用记忆化搜索 dfs(l, r, n)"]
    A --> B{"l + r 等于 n - 1 (两人相遇)?"}
    B -->|"是"| C(["返回 [1, 1]"])
    B -->|"否"| D["二进制枚举前半区胜者，强制 l 与 r 晋级"]
    D --> E["按晋级者相对顺序重编号得新状态 (nl, nr, (n+1)/2)"]
    E --> F["递归求子状态最早/最晚回合，分别加 1 取 min/max"]
    F --> Z(["记忆化并输出 [最早回合, 最晚回合]"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1900 The Earliest and Latest Rounds Where Players Compete.js](./1900%20The%20Earliest%20and%20Latest%20Rounds%20Where%20Players%20Compete.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/the-earliest-and-latest-rounds-where-players-compete/description/
 */

/**
 * @param {number} n
 * @param {number} firstPlayer
 * @param {number} secondPlayer
 * @return {number[]}
 */
function earliestAndLatest(n, firstPlayer, secondPlayer) {
    return dfs(firstPlayer - 1, secondPlayer - 1, n);
}
const f = Array.from({
    length: 30
}, ()=>Array.from({
        length: 30
    }, ()=>Array(31).fill(0)));
function dfs(l, r, n) {
    if (f[l][r][n] !== 0) {
        return decode(f[l][r][n]);
    }
    if (l + r === n - 1) {
        f[l][r][n] = encode(1, 1);
        return [
            1,
            1
        ];
    }
    let min = Number.MAX_SAFE_INTEGER;
    let max = Number.MIN_SAFE_INTEGER;
    const m = n >> 1;
    for(let i = 0; i < 1 << m; i++){
        const win = Array(n).fill(false);
        for(let j = 0; j < m; j++){
            if (i >> j & 1) {
                win[j] = true;
            } else {
                win[n - 1 - j] = true;
            }
        }
        if (n & 1) {
            win[m] = true;
        }
        win[n - 1 - l] = false;
        win[n - 1 - r] = false;
        win[l] = true;
        win[r] = true;
        let a = 0, b = 0, c = 0;
        for(let j = 0; j < n; j++){
            if (j === l) a = c;
            if (j === r) b = c;
            if (win[j]) c++;
        }
        const t = dfs(a, b, c);
        min = Math.min(min, t[0] + 1);
        max = Math.max(max, t[1] + 1);
    }
    f[l][r][n] = encode(min, max);
    return [
        min,
        max
    ];
}
function encode(x, y) {
    return x << 8 | y;
}
function decode(val) {
    return [
        val >> 8,
        val & 255
    ];
}
```

### Go

> 源码：[1900 The Earliest and Latest Rounds Where Players Compete.go](./1900%20The%20Earliest%20and%20Latest%20Rounds%20Where%20Players%20Compete.go)

```go
// @desc see:https://leetcode.com/problems/the-earliest-and-latest-rounds-where-players-compete/description/

var f [30][30][31]int

func earliestAndLatest(n int, firstPlayer int, secondPlayer int) []int {
	return dfs(firstPlayer-1, secondPlayer-1, n)
}

func dfs(l, r, n int) []int {
	if f[l][r][n] != 0 {
		return decode(f[l][r][n])
	}
	if l+r == n-1 {
		f[l][r][n] = encode(1, 1)
		return []int{1, 1}
	}

	min, max := 1<<30, -1<<31
	m := n >> 1

	for i := 0; i < (1 << m); i++ {
		win := make([]bool, n)
		for j := 0; j < m; j++ {
			if (i>>j)&1 == 1 {
				win[j] = true
			} else {
				win[n-1-j] = true
			}
		}
		if n&1 == 1 {
			win[m] = true
		}
		win[n-1-l] = false
		win[n-1-r] = false
		win[l] = true
		win[r] = true

		a, b, c := 0, 0, 0
		for j := 0; j < n; j++ {
			if j == l {
				a = c
			}
			if j == r {
				b = c
			}
			if win[j] {
				c++
			}
		}

		t := dfs(a, b, c)
		if t[0]+1 < min {
			min = t[0] + 1
		}
		if t[1]+1 > max {
			max = t[1] + 1
		}
	}

	f[l][r][n] = encode(min, max)
	return []int{min, max}
}

func encode(x, y int) int {
	return (x << 8) | y
}

func decode(val int) []int {
	return []int{val >> 8, val & 255}
}
```

### Rust

> 源码：[1900 The Earliest and Latest Rounds Where Players Compete.rs](./1900%20The%20Earliest%20and%20Latest%20Rounds%20Where%20Players%20Compete.rs)

```rust
// @desc see:https://leetcode.com/problems/the-earliest-and-latest-rounds-where-players-compete/description/

impl Solution {
    pub fn earliest_and_latest(n: i32, first_player: i32, second_player: i32) -> Vec<i32> {
        vec![]
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [tan-wei/leetcode-rust](https://github.com/tan-wei/leetcode-rust)。
- 题目来源：[力扣中文 #1900](https://leetcode.cn/problems/the-earliest-and-latest-rounds-where-players-compete/description/) · [LeetCode #1900](https://leetcode.com/problems/the-earliest-and-latest-rounds-where-players-compete/description/)。
