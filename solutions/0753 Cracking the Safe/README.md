# [753. 破解保险箱 (Cracking the Safe)](https://leetcode.cn/problems/cracking-the-safe/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`深度优先搜索`、`图`、`字符串`、`欧拉路径`、`欧拉回路`、`欧拉图`
>
> [力扣中文题面](https://leetcode.cn/problems/cracking-the-safe/description/) · [LeetCode 英文题面](https://leetcode.com/problems/cracking-the-safe/description/) | 源码：[JavaScript](./753%20Cracking%20the%20Safe.js) · [Go](./753%20Cracking%20the%20Safe.go) · [Rust](./753%20Cracking%20the%20Safe.rs)

## 题目描述

<p>有一个需要密码才能打开的保险箱。密码是&nbsp;<code>n</code> 位数, 密码的每一位都是范围&nbsp;<code>[0, k - 1]</code>&nbsp;中的一个数字。</p>

<p>保险箱有一种特殊的密码校验方法，你可以随意输入密码序列，保险箱会自动记住 <strong>最后&nbsp;<code>n</code>&nbsp;位输入</strong> ，如果匹配，则能够打开保险箱。</p>

<ul>
	<li>例如，正确的密码是 <code>"345"</code> ，并且你输入的是 <code>"012345"</code> ：
    <ul>
    	<li>输入 <code>0</code> 之后，最后 <code>3</code> 位输入是 <code>"0"</code> ，不正确。</li>
    	<li>输入 <code>1</code> 之后，最后 <code>3</code> 位输入是 <code>"01"</code> ，不正确。</li>
    	<li>输入 <code>2</code> 之后，最后 <code>3</code> 位输入是 <code>"012"</code> ，不正确。</li>
    	<li>输入 <code>3</code> 之后，最后 <code>3</code> 位输入是 <code>"123"</code> ，不正确。</li>
    	<li>输入 <code>4</code> 之后，最后 <code>3</code> 位输入是 <code>"234"</code> ，不正确。</li>
    	<li>输入 <code>5</code> 之后，最后 <code>3</code> 位输入是 <code>"345"</code> ，正确，打开保险箱。</li>
    </ul>
    </li>
</ul>

<p>在只知道密码位数 <code>n</code> 和范围边界 <code>k</code> 的前提下，请你找出并返回确保在输入的 <strong>某个时刻</strong> 能够打开保险箱的任一 <strong>最短</strong> 密码序列 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>n = 1, k = 2
<strong>输出：</strong>"10"
<strong>解释：</strong>密码只有 1 位，所以输入每一位就可以。"01" 也能够确保打开保险箱。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>n = 2, k = 2
<strong>输出：</strong>"01100"
<strong>解释：</strong>对于每种可能的密码：
- "00" 从第 4 位开始输入。
- "01" 从第 1 位开始输入。
- "10" 从第 3 位开始输入。
- "11" 从第 2 位开始输入。
因此 "01100" 可以确保打开保险箱。"01100"、"10011" 和 "11001" 也可以确保打开保险箱。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 4</code></li>
	<li><code>1 &lt;= k &lt;= 10</code></li>
	<li><code>1 &lt;= k<sup>n</sup> &lt;= 4096</code></li>
</ul>

## 解题思路（中文）

### 方法一：欧拉回路

> **思考**
>
> 要构造最短字符串，使每个长度为 $n$ 的 $k$ 进制串都作为子串出现。总长下界为 $k^n+n-1$，对应德布鲁因序列。
>
> 把长 $n-1$ 的串看作点，再接一个字符就是一条边，边即一个密码。每个点出入度均为 $k$，存在欧拉回路，回路上的边序便是最短覆盖。
>
> Hierholzer：从 $0$ 出发，边用整数 $u\cdot 10+x$ 去重，递归走完再把字符追加（后序），最后补上起点的 $n-1$ 个零。

我们可以对题目中所描述的内容构建有向图：将每个点看作一个长度为 $n-1$ 的 $k$ 字符串，每条边都带有一个从 $0$ 到 $k-1$ 的字符。如果点 $u$ 到点 $v$ 之间有一条有向边 $e$，假设 $e$ 携带的字符为 $c$，那么 $u+c$ 的末尾 $k-1$ 个字符形成的字符串等于 $v$，此时边 $u+c$ 就表示了一个长度为 $n$ 的密码。

在这个有向图中，一共有 $k^{n-1}$ 个点，每个点都有 $k$ 条出边，也有 $k$ 条入边，因此，该有向图存在欧拉回路，欧拉回路所经过的路径拼接起来就是题目中的答案。

时间复杂度 $O(k^n)$，空间复杂度 $O(k^n)$。

## Solution Explanation (English)

### Solution 1: Eulerian Circuit

> **Thinking**
>
> A shortest string that contains every length-$n$ password over $k$ digits is a de Bruijn sequence, length $k^n+n-1$.
>
> Nodes are $(n-1)$-mers; an extra digit is an edge, i.e. one password. Every degree is $k$, so an Eulerian circuit exists and spells the answer.
>
> Hierholzer from $0$: mark edge $u\cdot 10+x$, recurse, then append the digit (post-order), and finally add the $n-1$ zeros of the start.

We can construct a directed graph based on the description in the problem: each point is considered as a length $n-1$ $k$-string, and each edge carries a character from $0$ to $k-1$. If there is a directed edge $e$ from point $u$ to point $v$, and the character carried by $e$ is $c$, then the last $k-1$ characters of $u+c$ form the string $v$. At this point, the edge $u+c$ represents a password of length $n$.

In this directed graph, there are $k^{n-1}$ points, each point has $k$ outgoing edges and $k$ incoming edges. Therefore, this directed graph has an Eulerian circuit, and the path traversed by the Eulerian circuit is the answer to the problem.

The time complexity is $O(k^n)$, and the space complexity is $O(k^n)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入密码长度 n 与进制 k"]) --> A["以 n-1 位串为点、追加数字为边建有向图"]
    A --> B["从全零节点出发执行 Hierholzer DFS"]
    B --> C["枚举边 0..k-1，未走过则标记并递归下一状态"]
    C --> D["回溯时后序记录边字符形成欧拉回路"]
    D --> Z(["反转拼接字符并补前导 n-1 个 0 返回"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[753 Cracking the Safe.js](./753%20Cracking%20the%20Safe.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/cracking-the-safe/description/
 */

/**
 * @param {number} n
 * @param {number} k
 * @return {string}
 */
function crackSafe(n, k) {
    function dfs(u) {
        for(let x = 0; x < k; x++){
            const e = u * 10 + x;
            if (!vis.has(e)) {
                vis.add(e);
                const v = e % mod;
                dfs(v);
                ans.push(x.toString());
            }
        }
    }
    const mod = Math.pow(10, n - 1);
    const vis = new Set();
    const ans = [];
    dfs(0);
    ans.push('0'.repeat(n - 1));
    return ans.join('');
}
```

### Go

> 源码：[753 Cracking the Safe.go](./753%20Cracking%20the%20Safe.go)

```go
// @desc see:https://leetcode.com/problems/cracking-the-safe/description/

func crackSafe(n int, k int) string {
	mod := int(math.Pow(10, float64(n-1)))
	vis := map[int]bool{}
	ans := &strings.Builder{}
	var dfs func(int)
	dfs = func(u int) {
		for x := 0; x < k; x++ {
			e := u*10 + x
			if !vis[e] {
				vis[e] = true
				v := e % mod
				dfs(v)
				ans.WriteByte(byte('0' + x))
			}
		}
	}
	dfs(0)
	ans.WriteString(strings.Repeat("0", n-1))
	return ans.String()
}
```

### Rust

> 源码：[753 Cracking the Safe.rs](./753%20Cracking%20the%20Safe.rs)

```rust
// @desc see:https://leetcode.com/problems/cracking-the-safe/description/

use std::mem;

impl Solution {
    fn dfs(k: u16, modulus: u16, suffix: u16, visited: &mut [bool], result: &mut String) {
        let base = suffix * k;

        for i in 0..k {
            let edge = base + i;

            if !mem::replace(&mut visited[usize::from(edge)], true) {
                Self::dfs(k, modulus, edge % modulus, visited, result);
            }
        }

        result.push(char::from(b'0' + (suffix % k) as u8));
    }

    pub fn crack_safe(n: i32, k: i32) -> String {
        let n = n as u16;
        let k = k as u16;

        if n == 1 {
            "0123456789"[..usize::from(k)].into()
        } else {
            let total = k.pow(n.into());
            let mut result = String::with_capacity((total + n - 1) as _);
            let mut visited = vec![false; total as _];

            Self::dfs(k, total / k, 0, &mut visited, &mut result);

            for _ in 2..n {
                result.push('0');
            }

            result
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #753](https://leetcode.cn/problems/cracking-the-safe/description/) · [LeetCode #753](https://leetcode.com/problems/cracking-the-safe/description/)。
