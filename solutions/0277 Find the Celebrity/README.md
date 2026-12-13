# [277. 搜寻名人 (Find the Celebrity) 🔒](https://leetcode.cn/problems/find-the-celebrity/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`图`、`双指针`、`交互`
>
> [力扣中文题面](https://leetcode.cn/problems/find-the-celebrity/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-the-celebrity/description/) | 源码：[JavaScript](./277%20Find%20the%20Celebrity.js) · [Go](./277%20Find%20the%20Celebrity.go) · [Rust](./277%20Find%20the%20Celebrity.rs)

## 题目描述

<p>假设你是一个专业的狗仔，参加了一个&nbsp;<code>n</code>&nbsp;人派对，其中每个人被从&nbsp;<code>0</code>&nbsp;到&nbsp;<code>n - 1</code>&nbsp;标号。在这个派对人群当中可能存在一位&nbsp;“名人”。所谓 “名人” 的定义是：其他所有&nbsp;<code>n - 1</code>&nbsp;个人都认识他/她，而他/她并不认识其他任何人。</p>

<p>现在你想要确认这个 “名人” 是谁，或者确定这里没有&nbsp;“名人”。而你唯一能做的就是问诸如 “A&nbsp;你好呀，请问你认不认识&nbsp;B呀？”&nbsp;的问题，以确定 A 是否认识 B。你需要在（渐近意义上）尽可能少的问题内来确定这位 “名人” 是谁（或者确定这里没有 “名人”）。</p>

<p>给定整数&nbsp;<code>n</code>&nbsp;和一个辅助函数&nbsp;<code>bool knows(a, b)</code>&nbsp;用来获取&nbsp;<code>a</code> 是否认识&nbsp;<code>b</code>。实现一个函数&nbsp;<code>int findCelebrity(n)</code>。派对最多只会有一个 “名人” 参加。</p>

<p>若&nbsp;“名人” 存在，请返回他/她的编号；若&nbsp;“名人”&nbsp;不存在，请返回&nbsp;<code>-1</code>。</p>

<p><strong>注意</strong>&nbsp;<code>n x n</code>&nbsp;的二维数组&nbsp;<code>graph</code>&nbsp;给定的输入并不是&nbsp;<strong>直接</strong>&nbsp;提供给你的，而是&nbsp;<strong>只能</strong>&nbsp;通过辅助函数 <code>knows</code>&nbsp;获取。<code>graph[i][j] == 1</code>&nbsp;表示&nbsp;<code>i</code> 认识 <code>j</code>，而&nbsp;<code>graph[i][j] == 0</code>&nbsp;表示&nbsp;<code>j</code>&nbsp;不认识&nbsp;<code>i</code>。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1:</strong></p>
<img alt="" src="./images/g1.jpg" style="width: 224px; height: 145px;" />
<pre>
<strong>输入: </strong>graph = [[1,1,0],[0,1,0],[1,1,1]]
<strong>输出: </strong>1
<strong>解释: </strong>有编号分别为 0、1 和 2 的三个人。graph[i][j] = 1 代表编号为 i 的人认识编号为 j 的人，而 graph[i][j] = 0 则代表编号为 i 的人不认识编号为 j 的人。“名人” 是编号 1 的人，因为 0 和 2 均认识他/她，但 1 不认识任何人。
</pre>
<strong> </strong>

<p><strong><strong class="example">示例&nbsp;2:</strong></strong></p>
<img alt="" src="./images/g2.jpg" style="width: 224px; height: 145px;" />
<pre>
<strong>输入: </strong>graph = [[1,0,1],[1,1,0],[0,1,1]]
<strong>输出: </strong>-1
<strong>解释: </strong>没有 “名人”
</pre>

<p><strong>&nbsp;</strong></p>
<strong> </strong>

<p><strong><strong>提示：</strong></strong></p>
<strong> </strong>

<ul>
	<li><code>n == graph.length == graph[i].length</code></li>
	<li><code>2 &lt;= n &lt;= 100</code></li>
	<li><code>graph[i][j]</code> 是 <code>0</code> 或 <code>1</code></li>
	<li><code>graph[i][i] == 1</code></li>
</ul>
<strong> </strong>

<p><strong>&nbsp;</strong></p>
<strong> </strong>

<p><strong><strong>进阶：</strong></strong>如果允许调用 API <code>knows</code> 的最大次数为 <code>3 * n</code> ，你可以设计一个不超过最大调用次数的解决方案吗？</p>
<strong> </strong>

<ol>
</ol>
<strong> </strong>

## 解题思路（中文）

### 方法一：O(n) 遍历

> **思考**
>
> 对每对人调用 $\textit{knows}$ 是平方次询问。名人至多一个：若 $a$ 认识 $b$，则 $a$ 不是名人，候选人可换成 $b$。
>
> 先线性选出唯一候选，再验证他不认识任何人且所有人都认识他。

经过验证，若暴力遍历，调用 $O(n^2)$ 次 $\textit{knows}$ 方法，会报 TLE 错误。因此，我们需要寻找更优的解法。

要找出 $n$ 个人中的名人，题目给我们的关键信息是：1. 名人不认识其他所有人；2. 其他所有人都认识名人。

那么，我们初始时假定名人 $\textit{ans}=0$。然后在 $[1,n)$ 范围内遍历 $i$，若 $\textit{ans}$ 认识 $i$，说明 $\textit{ans}$ 不是我们要找的名人，此时我们可以直接将 $\textit{ans}$ 更新为 $i$。

为什么呢？我们来举个实际的例子。

```bash
ans = 0
for i in [1,n) {
	if (ans knows i) {
		ans = i
	}
}

ans = 0

ans not knows 1
ans not knows 2
ans knows 3
ans = 3

ans not knows 4
ans not knows 5
ans not knows 6
ans = 6
```

这里 $\textit{ans}$ 认识 $3$，说明 $\textit{ans}$ 不是名人（即 $0$ 不是名人），那么名人会是 $1$ 或者 $2$ 吗？不会！因为若 $1$ 或者 $2$ 是名人，那么 $0$ 应该认识 $1$ 或者 $2$ 才对，与前面的例子冲突。因此，我们可以直接将 $\textit{ans}$ 更新为 $i$。

我们找出 $\textit{ans}$ 之后，接下来再遍历一遍，判断 $\textit{ans}$ 是否满足名人的条件。若不满足，返回 $-1$。

否则遍历结束，返回 $\textit{ans}$。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Querying $\textit{knows}$ for every pair is quadratic. There is at most one celebrity: if $a$ knows $b$, then $a$ is not it and $b$ becomes the candidate.
>
> A linear pass leaves one candidate; a second pass checks that they know nobody and everybody knows them.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入人数 n 与 knows 接口"]) --> A["初始化候选名人 cand = 0"]
    A --> B["遍历 i = 1..n-1: 若 knows(cand, i) 则 cand = i"]
    B --> C["遍历验证每个其他人 i ≠ cand"]
    C --> D{"knows(cand, i) 或 !knows(i, cand) ?"}
    D -->|"是"| E(["候选失效, 返回 -1"])
    D -->|"否"| C
    C --> Z(["全部通过验证, 返回 cand"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[277 Find the Celebrity.js](./277%20Find%20the%20Celebrity.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-the-celebrity/description/
 */

/**
 * @param {function} knows()
 * @return {function}
 */
var solution = function(knows) {
  /**
   * @param {integer} n Total people
   * @return {integer} The celebrity
   */
  return function(n) {
    let candidate = 0;

    for (let i = 1; i < n; i++) {
      if (knows(candidate, i)) {
        candidate = i;
      }
    }

    for (let i = 0; i < n; i++) {
      if (i !== candidate && (knows(candidate, i) || !knows(i, candidate))) {
        return -1;
      }
    }

    return candidate;
  };
};
```

### Go

> 源码：[277 Find the Celebrity.go](./277%20Find%20the%20Celebrity.go)

```go
// @desc see:https://leetcode.com/problems/find-the-celebrity/description/

/**
 * The knows API is already defined for you.
 *     knows := func(a int, b int) bool
 */
func solution(knows func(a int, b int) bool) func(n int) int {
	return func(n int) int {
		ans := 0
		for i := 1; i < n; i++ {
			if knows(ans, i) {
				ans = i
			}
		}
		for i := 0; i < n; i++ {
			if ans != i {
				if knows(ans, i) || !knows(i, ans) {
					return -1
				}
			}
		}
		return ans
	}
}
```

### Rust

> 源码：[277 Find the Celebrity.rs](./277%20Find%20the%20Celebrity.rs)

```rust
// @desc see:https://leetcode.com/problems/find-the-celebrity/description/

struct Solution {
    adj: Vec<Vec<bool>>,
    n: usize,
}

impl Solution {
    pub fn new(graph: Vec<Vec<i32>>) -> Self {
        let n = graph.len();
        let mut adj = vec![vec![false; n]; n];
        for i in 0..n {
            for j in 0..n {
                adj[i][j] = graph[i][j] == 1;
            }
        }
        Solution { adj, n }
    }

    fn knows(&self, a: i32, b: i32) -> bool {
        self.adj[a as usize][b as usize]
    }
}

impl Solution {
    pub fn find_celebrity(&self, n: i32) -> i32 {
        let n = n as usize;
        for i in 0..n {
            let mut x = 0;
            let mut y = 0;
            for j in 0..n {
                if i != j {
                    if self.knows(i as i32, j as i32) {
                        x += 1;
                    }
                    if self.knows(j as i32, i as i32) {
                        y += 1;
                    }
                }
            }
            if x == 0 && y == n - 1 {
                return i as i32;
            }
        }
        -1
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [warycat/rustgym](https://github.com/warycat/rustgym)（MIT）。
- 题目来源：[力扣中文 #277](https://leetcode.cn/problems/find-the-celebrity/description/) · [LeetCode #277](https://leetcode.com/problems/find-the-celebrity/description/)。
