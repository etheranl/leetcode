# [2791. 树中可以形成回文的路径数 (Count Paths That Can Form a Palindrome in a Tree)](https://leetcode.cn/problems/count-paths-that-can-form-a-palindrome-in-a-tree/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`位运算`、`树`、`深度优先搜索`、`哈希表`
>
> [力扣中文题面](https://leetcode.cn/problems/count-paths-that-can-form-a-palindrome-in-a-tree/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-paths-that-can-form-a-palindrome-in-a-tree/description/) | 源码：[JavaScript](./2791%20Count%20Paths%20That%20Can%20Form%20a%20Palindrome%20in%20a%20Tree.js) · [Go](./2791%20Count%20Paths%20That%20Can%20Form%20a%20Palindrome%20in%20a%20Tree.go) · [Rust](./2791%20Count%20Paths%20That%20Can%20Form%20a%20Palindrome%20in%20a%20Tree.rs)

## 题目描述

<p>给你一棵 <strong>树</strong>（即，一个连通、无向且无环的图），<strong>根</strong> 节点为 <code>0</code> ，由编号从 <code>0</code> 到 <code>n - 1</code> 的 <code>n</code> 个节点组成。这棵树用一个长度为 <code>n</code> 、下标从 <strong>0</strong> 开始的数组 <code>parent</code> 表示，其中 <code>parent[i]</code> 为节点 <code>i</code> 的父节点，由于节点 <code>0</code> 为根节点，所以 <code>parent[0] == -1</code> 。</p>

<p>另给你一个长度为 <code>n</code> 的字符串 <code>s</code> ，其中 <code>s[i]</code> 是分配给 <code>i</code> 和 <code>parent[i]</code> 之间的边的字符。<code>s[0]</code> 可以忽略。</p>

<p>找出满足 <code>u &lt; v</code> ，且从 <code>u</code> 到 <code>v</code> 的路径上分配的字符可以 <strong>重新排列</strong> 形成 <strong>回文</strong> 的所有节点对&nbsp;<code>(u, v)</code> ，并返回节点对的数目。</p>

<p>如果一个字符串正着读和反着读都相同，那么这个字符串就是一个 <strong>回文</strong> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img alt="" src="./images/treedrawio-8drawio.png" style="width: 281px; height: 181px;" /></p>

<pre>
<strong>输入：</strong>parent = [-1,0,0,1,1,2], s = "acaabc"
<strong>输出：</strong>8
<strong>解释：</strong>符合题目要求的节点对分别是：
- (0,1)、(0,2)、(1,3)、(1,4) 和 (2,5) ，路径上只有一个字符，满足回文定义。
- (2,3)，路径上字符形成的字符串是 "aca" ，满足回文定义。
- (1,5)，路径上字符形成的字符串是 "cac" ，满足回文定义。
- (3,5)，路径上字符形成的字符串是 "acac" ，可以重排形成回文 "acca" 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>parent = [-1,0,0,0,0], s = "aaaaa"
<strong>输出：</strong>10
<strong>解释：</strong>任何满足 u &lt; v 的节点对 (u,v) 都符合题目要求。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == parent.length == s.length</code></li>
	<li><code>1 &lt;= n &lt;= 10<sup>5</sup></code></li>
	<li>对于所有 <code>i &gt;= 1</code> ，<code>0 &lt;= parent[i] &lt;= n - 1</code> 均成立</li>
	<li><code>parent[0] == -1</code></li>
	<li><code>parent</code> 表示一棵有效的树</li>
	<li><code>s</code> 仅由小写英文字母组成</li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 树上简单路径对应的字符重排后若能成回文，则计入答案。路径条数为平方，边权是字母，直接枚举路径不可行。
>
> 根到点的字母奇偶压成 $20$ 位掩码，路径异或为两端到根的异或。重排回文要求异或至多一位为 $1$。DFS 时用计数器查询已出现的相同掩码以及只差一位的掩码，再把当前掩码入库。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Count simple paths whose characters can be rearranged into a palindrome. There are quadratically many paths and the labels are letters, so enumeration is impossible.
>
> XOR-pack the parity of letters from the root to a node in a $20$-bit mask; a path is the XOR of its ends. A palindrome permutation allows at most one bit set. During a DFS, a counter looks up the same mask and the twenty masks that differ by one bit, then records the current mask.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入父节点数组 parent 与边字母 s"]) --> A["构建带字符掩码的树邻接表 g，哈希表 cnt[0] = 1"]
    A --> B["DFS 维护根到当前点路径的字符奇偶掩码 mask"]
    B --> C["累加 ans += cnt[mask] 及仅翻转 1 位后的 cnt[mask ^ (1 shl i)]"]
    C --> D["将当前 mask 计入 cnt 后递归访问子节点"]
    D --> Z(["DFS 结束返回回文路径数 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2791 Count Paths That Can Form a Palindrome in a Tree.js](./2791%20Count%20Paths%20That%20Can%20Form%20a%20Palindrome%20in%20a%20Tree.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-paths-that-can-form-a-palindrome-in-a-tree/description/
 */

/**
 * @param {number[]} parent
 * @param {string} s
 * @return {number}
 */
function countPalindromePaths(parent, s) {
    const n = parent.length;
    const g = Array.from({
        length: n
    }, ()=>[]);
    for(let i = 1; i < n; ++i){
        g[parent[i]].push([
            i,
            1 << s.charCodeAt(i) - 97
        ]);
    }
    const cnt = new Map();
    cnt.set(0, 1);
    let ans = 0;
    const dfs = (i, xor)=>{
        for (const [j, v] of g[i]){
            const x = xor ^ v;
            ans += cnt.get(x) || 0;
            for(let k = 0; k < 26; ++k){
                ans += cnt.get(x ^ 1 << k) || 0;
            }
            cnt.set(x, (cnt.get(x) || 0) + 1);
            dfs(j, x);
        }
    };
    dfs(0, 0);
    return ans;
}
```

### Go

> 源码：[2791 Count Paths That Can Form a Palindrome in a Tree.go](./2791%20Count%20Paths%20That%20Can%20Form%20a%20Palindrome%20in%20a%20Tree.go)

```go
// @desc see:https://leetcode.com/problems/count-paths-that-can-form-a-palindrome-in-a-tree/description/

func countPalindromePaths(parent []int, s string) (ans int64) {
	type pair struct{ i, v int }
	n := len(parent)
	g := make([][]pair, n)
	for i := 1; i < n; i++ {
		p := parent[i]
		g[p] = append(g[p], pair{i, 1 << (s[i] - 'a')})
	}
	cnt := map[int]int{0: 1}
	var dfs func(i, xor int)
	dfs = func(i, xor int) {
		for _, e := range g[i] {
			x := xor ^ e.v
			ans += int64(cnt[x])
			for k := 0; k < 26; k++ {
				ans += int64(cnt[x^(1<<k)])
			}
			cnt[x]++
			dfs(e.i, x)
		}
	}
	dfs(0, 0)
	return
}
```

### Rust

> 源码：[2791 Count Paths That Can Form a Palindrome in a Tree.rs](./2791%20Count%20Paths%20That%20Can%20Form%20a%20Palindrome%20in%20a%20Tree.rs)

```rust
// @desc see:https://leetcode.com/problems/count-paths-that-can-form-a-palindrome-in-a-tree/description/

use std::collections::HashMap;

impl Solution {
    pub fn count_palindrome_paths(parent: Vec<i32>, s: String) -> i64 {
        let n = parent.len();
        let bytes = s.as_bytes();
        let mut g = vec![Vec::new(); n];
        for i in 1..n {
            let p = parent[i] as usize;
            g[p].push((i, 1u32 << (bytes[i] - b'a')));
        }
        let mut cnt: HashMap<u32, i64> = HashMap::with_capacity(n);
        cnt.insert(0, 1);
        let mut ans = 0i64;
        let mut stack = vec![(0usize, 0u32)];
        while let Some((u, xor)) = stack.pop() {
            for &(v, mask) in &g[u] {
                let x = xor ^ mask;
                ans += *cnt.get(&x).unwrap_or(&0);
                for k in 0..26 {
                    ans += *cnt.get(&(x ^ (1u32 << k))).unwrap_or(&0);
                }
                *cnt.entry(x).or_insert(0) += 1;
                stack.push((v, x));
            }
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2791](https://leetcode.cn/problems/count-paths-that-can-form-a-palindrome-in-a-tree/description/) · [LeetCode #2791](https://leetcode.com/problems/count-paths-that-can-form-a-palindrome-in-a-tree/description/)。
