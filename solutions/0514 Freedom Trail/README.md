# [514. 自由之路 (Freedom Trail)](https://leetcode.cn/problems/freedom-trail/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`深度优先搜索`、`广度优先搜索`、`字符串`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/freedom-trail/description/) · [LeetCode 英文题面](https://leetcode.com/problems/freedom-trail/description/) | 源码：[JavaScript](./514%20Freedom%20Trail.js) · [Go](./514%20Freedom%20Trail.go) · [Rust](./514%20Freedom%20Trail.rs)

## 题目描述

<p>电子游戏“辐射4”中，任务 <strong>“通向自由”</strong> 要求玩家到达名为 “<strong>Freedom Trail Ring”</strong> 的金属表盘，并使用表盘拼写特定关键词才能开门。</p>

<p>给定一个字符串&nbsp;<code>ring</code>&nbsp;，表示刻在外环上的编码；给定另一个字符串&nbsp;<code>key</code>&nbsp;，表示需要拼写的关键词。您需要算出能够拼写关键词中所有字符的<strong>最少</strong>步数。</p>

<p>最初，<strong>ring&nbsp;</strong>的第一个字符与 <code>12:00</code> 方向对齐。您需要顺时针或逆时针旋转 <code>ring</code> 以使&nbsp;<strong>key&nbsp;</strong>的一个字符在 <code>12:00</code> 方向对齐，然后按下中心按钮，以此逐个拼写完&nbsp;<strong><code>key</code>&nbsp;</strong>中的所有字符。</p>

<p>旋转&nbsp;<code>ring</code><strong>&nbsp;</strong>拼出 key 字符&nbsp;<code>key[i]</code><strong>&nbsp;</strong>的阶段中：</p>

<ol>
	<li>您可以将&nbsp;<strong>ring&nbsp;</strong>顺时针或逆时针旋转&nbsp;<strong>一个位置&nbsp;</strong>，计为1步。旋转的最终目的是将字符串&nbsp;<strong><code>ring</code>&nbsp;</strong>的一个字符与 <code>12:00</code> 方向对齐，并且这个字符必须等于字符&nbsp;<strong><code>key[i]</code> 。</strong></li>
	<li>如果字符&nbsp;<strong><code>key[i]</code>&nbsp;</strong>已经对齐到12:00方向，您需要按下中心按钮进行拼写，这也将算作&nbsp;<strong>1 步</strong>。按完之后，您可以开始拼写&nbsp;<strong>key&nbsp;</strong>的下一个字符（下一阶段）, 直至完成所有拼写。</li>
</ol>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img src="./images/ring.jpg" style="height: 450px; width: 450px;" /></p>

<center>&nbsp;</center>

<pre>
<strong>输入:</strong> ring = "godding", key = "gd"
<strong>输出:</strong> 4
<strong>解释:</strong>
 对于 key 的第一个字符 'g'，已经在正确的位置, 我们只需要1步来拼写这个字符。 
 对于 key 的第二个字符 'd'，我们需要逆时针旋转 ring "godding" 2步使它变成 "ddinggo"。
 当然, 我们还需要1步进行拼写。
 因此最终的输出是 4。
</pre>

<p><strong>示例 2:</strong></p>

<pre>
<strong>输入:</strong> ring = "godding", key = "godding"
<strong>输出:</strong> 13
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= ring.length, key.length &lt;= 100</code></li>
	<li><code>ring</code>&nbsp;和&nbsp;<code>key</code>&nbsp;只包含小写英文字母</li>
	<li><strong>保证</strong> 字符串&nbsp;<code>key</code>&nbsp;一定可以由字符串 &nbsp;<code>ring</code>&nbsp;旋转拼出</li>
</ul>

## 解题思路（中文）

### 方法一：动态规划

> **思考**
>
> 转盘每次转到 $\textit{key}$ 的下一个字符，可顺时可逆时，还要按确认键。若对每个字符枚举所有环上位置，朴素搜索分支随 `|key|` 增长。
>
> 设 $f[i][j]$ 为拼出 $\textit{key}$ 前 $i+1$ 个字符且指针停在 $j$ 的最少步数。同一字符的候选位置可预处理。从上一字符的位置转移到当前位置，代价是环上较短弧长再加一次确认。最后在 $\textit{key}$ 末字符的所有位置上取最小即可。

我们首先预处理出字符串 $\textit{ring}$ 中每个字符 $c$ 出现的位置列表，记录在数组 $\textit{pos}[c]$ 中。不妨假设字符串 $\textit{key}$ 和 $\textit{ring}$ 的长度分别为 $m$ 和 $n$。

然后我们定义 $f[i][j]$ 表示拼写完字符串 $\textit{key}$ 的前 $i+1$ 个字符，且 $\textit{ring}$ 的第 $j$ 个字符与 $12:00$ 方向对齐的最少步数。初始时 $f[i][j]=+\infty$。答案为 $\min_{0 \leq j < n} f[m - 1][j]$。

我们可以先初始化 $f[0][j]$，其中 $j$ 是字符 $\textit{key}[0]$ 在 $\textit{ring}$ 中出现的位置。由于 $\textit{ring}$ 的第 $j$ 个字符与 $12:00$ 方向对齐，因此我们只需要 $1$ 步即可拼写出 $\textit{key}[0]$。此外，我们还需要 $\min(j, n - j)$ 步将 $\textit{ring}$ 旋转到 $12:00$ 方向。因此 $f[0][j]=\min(j, n - j) + 1$。

接下来，我们考虑当 $i \geq 1$ 时，状态如何转移。我们可以枚举 $\textit{key}[i]$ 在 $\textit{ring}$ 中的位置列表 $\textit{pos}[\textit{key}[i]]$，并枚举 $\textit{key}[i-1]$ 在 $\textit{ring}$ 中的位置列表 $\textit{pos}[\textit{key}[i-1]]$，然后更新 $f[i][j]$，即 $f[i][j]=\min_{k \in \textit{pos}[\textit{key}[i-1]]} f[i-1][k] + \min(\textit{abs}(j - k), n - \textit{abs}(j - k)) + 1$。

最后，我们返回 $\min_{0 \leq j \lt n} f[m - 1][j]$ 即可。

时间复杂度 $O(mn^2)$，空间复杂度 $O(mn)$。其中 $m$ 和 $n$ 分别是字符串 $\textit{key}$ 和 $\textit{ring}$ 的长度。

## Solution Explanation (English)

### Solution 1: Dynamic Programming

> **Thinking**
>
> Each key character may be reached clockwise or counterclockwise, then confirmed. Branching over every ring position for every key character grows with $|\textit{key}|$.
>
> Let $f[i][j]$ be the minimum steps to spell the first $i+1$ key characters and stop at index $j$. Precompute positions of each letter. A transition adds the shorter arc plus one press. The answer is the minimum among positions of the last key character.

First, we preprocess the positions of each character $c$ in the string $\textit{ring}$, and record them in the array $\textit{pos}[c]$. Suppose the lengths of the strings $\textit{key}$ and $\textit{ring}$ are $m$ and $n$, respectively.

Then we define $f[i][j]$ as the minimum number of steps to spell the first $i+1$ characters of the string $\textit{key}$, and the $j$-th character of $\textit{ring}$ is aligned with the $12:00$ direction. Initially, $f[i][j]=+\infty$. The answer is $\min_{0 \leq j < n} f[m - 1][j]$.

We can first initialize $f[0][j]$, where $j$ is the position where the character $\textit{key}[0]$ appears in $\textit{ring}$. Since the $j$-th character of $\textit{ring}$ is aligned with the $12:00$ direction, we only need $1$ step to spell $\textit{key}[0]$. In addition, we need $\min(j, n - j)$ steps to rotate $\textit{ring}$ to the $12:00$ direction. Therefore, $f[0][j]=\min(j, n - j) + 1$.

Next, we consider how the state transitions when $i \geq 1$. We can enumerate the position list $\textit{pos}[\textit{key}[i]]$ where $\textit{key}[i]$ appears in $\textit{ring}$, and enumerate the position list $\textit{pos}[\textit{key}[i-1]]$ where $\textit{key}[i-1]$ appears in $\textit{ring}$, and then update $f[i][j]$, i.e., $f[i][j]=\min_{k \in \textit{pos}[\textit{key}[i-1]]} f[i-1][k] + \min(\textit{abs}(j - k), n - \textit{abs}(j - k)) + 1$.

Finally, we return $\min_{0 \leq j \lt n} f[m - 1][j]$.

The time complexity is $O(mn^2)$, and the space complexity is $O(mn)$, where $m$ and $n$ are the lengths of the strings $\textit{key}$ and $\textit{ring}$, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入转盘 ring 与目标串 key"]) --> A["预处理 ring 中每个字符出现的所有下标位置"]
    A --> B["初始化状态表 states = {0: 0}"]
    B --> C["遍历 key 的每个目标字符 ch"]
    C --> D["枚举上一状态位置 prev 与当前字符可选位置 pos"]
    D --> E["计算环形最短步数 min(|pos-prev|, n-|pos-prev|) + 1 并更新最小代价"]
    E --> F(["全部字符处理完返回末状态最小值"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[514 Freedom Trail.js](./514%20Freedom%20Trail.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/freedom-trail/description/
 */

/**
 * @param {string} ring
 * @param {string} key
 * @return {number}
 */
var findRotateSteps = function (ring, key) {
  const n = ring.length, positions = new Map();
  for (let i = 0; i < n; i++) {
    if (!positions.has(ring[i])) positions.set(ring[i], []);
    positions.get(ring[i]).push(i);
  }
  let states = new Map([[0, 0]]);
  for (const ch of key) {
    const next = new Map();
    for (const pos of positions.get(ch)) {
      let best = Infinity;
      for (const [from, cost] of states) {
        const diff = Math.abs(pos - from);
        best = Math.min(best, cost + Math.min(diff, n - diff) + 1);
      }
      next.set(pos, best);
    }
    states = next;
  }
  return Math.min(...states.values());
};
```

### Go

> 源码：[514 Freedom Trail.go](./514%20Freedom%20Trail.go)

```go
// @desc see:https://leetcode.com/problems/freedom-trail/description/

func findRotateSteps(ring string, key string) int {
	m, n := len(key), len(ring)
	pos := [26][]int{}
	for j, c := range ring {
		pos[c-'a'] = append(pos[c-'a'], j)
	}
	f := make([][]int, m)
	for i := range f {
		f[i] = make([]int, n)
		for j := range f[i] {
			f[i][j] = 1 << 30
		}
	}
	for _, j := range pos[key[0]-'a'] {
		f[0][j] = min(j, n-j) + 1
	}
	for i := 1; i < m; i++ {
		for _, j := range pos[key[i]-'a'] {
			for _, k := range pos[key[i-1]-'a'] {
				f[i][j] = min(f[i][j], f[i-1][k]+min(abs(j-k), n-abs(j-k))+1)
			}
		}
	}
	ans := 1 << 30
	for _, j := range pos[key[m-1]-'a'] {
		ans = min(ans, f[m-1][j])
	}
	return ans
}

func abs(x int) int {
	if x < 0 {
		return -x
	}
	return x
}
```

### Rust

> 源码：[514 Freedom Trail.rs](./514%20Freedom%20Trail.rs)

```rust
// @desc see:https://leetcode.com/problems/freedom-trail/description/

use std::mem;

impl Solution {
    pub fn find_rotate_steps(ring: String, key: String) -> i32 {
        let ring_size = ring.len() as i32;
        let mut indices = <[Vec<_>; 26]>::default();

        for (i, c) in (0..).zip(ring.into_bytes()) {
            indices[usize::from(c - b'a')].push(i);
        }

        let mut cache = vec![(0, 0)];
        let mut temp = Vec::new();

        for c in key.into_bytes() {
            temp.extend(indices[usize::from(c - b'a')].iter().map(|&i| {
                (
                    i,
                    cache
                        .iter()
                        .map(|&(j, value)| {
                            let (x, y) = if j < i { (j, i) } else { (i, j) };
                            let d = y - x;

                            value + d.min(ring_size - d)
                        })
                        .min()
                        .unwrap()
                        + 1,
                )
            }));

            mem::swap(&mut cache, &mut temp);

            temp.clear();
        }

        cache.into_iter().map(|(_, value)| value).min().unwrap()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #514](https://leetcode.cn/problems/freedom-trail/description/) · [LeetCode #514](https://leetcode.com/problems/freedom-trail/description/)。
