# [997. 找到小镇的法官 (Find the Town Judge)](https://leetcode.cn/problems/find-the-town-judge/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`图`、`数组`、`哈希表`
>
> [力扣中文题面](https://leetcode.cn/problems/find-the-town-judge/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-the-town-judge/description/) | 源码：[JavaScript](./997%20Find%20the%20Town%20Judge.js) · [Go](./997%20Find%20the%20Town%20Judge.go) · [Rust](./997%20Find%20the%20Town%20Judge.rs)

## 题目描述

<p>小镇里有 <code>n</code> 个人，按从 <code>1</code> 到 <code>n</code> 的顺序编号。传言称，这些人中有一个暗地里是小镇法官。</p>

<p>如果小镇法官真的存在，那么：</p>

<ol>
	<li>小镇法官不会信任任何人。</li>
	<li>每个人（除了小镇法官）都信任这位小镇法官。</li>
	<li>只有一个人同时满足属性 <strong>1</strong> 和属性 <strong>2</strong> 。</li>
</ol>

<p>给你一个数组 <code>trust</code> ，其中 <code>trust[i] = [a<sub>i</sub>, b<sub>i</sub>]</code> 表示编号为 <code>a<sub>i</sub></code> 的人信任编号为 <code>b<sub>i</sub></code> 的人。</p>

<p>如果小镇法官存在并且可以确定他的身份，请返回该法官的编号；否则，返回 <code>-1</code> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>n = 2, trust = [[1,2]]
<strong>输出：</strong>2
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>n = 3, trust = [[1,3],[2,3]]
<strong>输出：</strong>3
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>n = 3, trust = [[1,3],[2,3],[3,1]]
<strong>输出：</strong>-1
</pre>

&nbsp;

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 1000</code></li>
	<li><code>0 &lt;= trust.length &lt;= 10<sup>4</sup></code></li>
	<li><code>trust[i].length == 2</code></li>
	<li><code>trust</code> 中的所有<code>trust[i] = [a<sub>i</sub>, b<sub>i</sub>]</code> <strong>互不相同</strong></li>
	<li><code>a<sub>i</sub> != b<sub>i</sub></code></li>
	<li><code>1 &lt;= a<sub>i</sub>, b<sub>i</sub> &lt;= n</code></li>
</ul>

## 解题思路（中文）

### 方法一：计数

> **思考**
>
> 法官不信任任何人且被其余 $n-1$ 人信任。建图找入度 $n-1$、出度 $0$ 的点即可。两次数组分别统计信任与被信任次数，一次扫描 $\textit{trust}$ 后检查每个编号。

我们创建两个长度为 $n + 1$ 的数组 $\textit{cnt1}$ 和 $\textit{cnt2}$，分别表示每个人信任的人数和被信任的人数。

接下来，我们遍历数组 $\textit{trust}$，对于每一项 $[a_i, b_i]$，我们将 $\textit{cnt1}[a_i]$ 和 $\textit{cnt2}[b_i]$ 分别加 $1$。

最后，我们在 $[1,..n]$ 范围内枚举每个人 $i$，如果 $\textit{cnt1}[i] = 0$ 且 $\textit{cnt2}[i] = n - 1$，则说明 $i$ 是小镇法官，返回 $i$ 即可。否则遍历结束后，返回 $-1$。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为数组 $\textit{trust}$ 的长度。

## Solution Explanation (English)

### Solution 1: Counting

> **Thinking**
>
> The judge trusts nobody and is trusted by the other $n-1$ people. That is the unique node with out-degree $0$ and in-degree $n-1$. Two count arrays record trusts and trusted-by; after one pass over $\textit{trust}$, scan every label.

We create two arrays $\textit{cnt1}$ and $\textit{cnt2}$ of length $n + 1$, representing the number of people each person trusts and the number of people who trust each person, respectively.

Next, we traverse the array $\textit{trust}$, for each item $[a_i, b_i]$, we increment $\textit{cnt1}[a_i]$ and $\textit{cnt2}[b_i]$ by $1$.

Finally, we enumerate each person $i$ in the range $[1,..n]$. If $\textit{cnt1}[i] = 0$ and $\textit{cnt2}[i] = n - 1$, it means that $i$ is the town judge, and we return $i$. Otherwise, if no such person is found after the traversal, we return $-1$.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{trust}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入人数 n 与信任表 trust"]) --> A["初始化出度 cnt1 与入度 cnt2 数组"]
    A --> B["遍历 [a, b]: cnt1[a]++, cnt2[b]++"]
    B --> C["枚举编号 i 从 1 到 n"]
    C --> D{"cnt1[i] == 0 且 cnt2[i] == n - 1?"}
    D -->|"是"| E(["返回法官编号 i"])
    D -->|"否"| C
    C -->|"枚举结束"| Z(["返回 -1"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[997 Find the Town Judge.js](./997%20Find%20the%20Town%20Judge.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-the-town-judge/description/
 */

/**
 * @param {number} n
 * @param {number[][]} trust
 * @return {number}
 */
function findJudge(n, trust) {
    const cnt1 = new Array(n + 1).fill(0);
    const cnt2 = new Array(n + 1).fill(0);
    for (const [a, b] of trust){
        ++cnt1[a];
        ++cnt2[b];
    }
    for(let i = 1; i <= n; ++i){
        if (cnt1[i] === 0 && cnt2[i] === n - 1) {
            return i;
        }
    }
    return -1;
}
```

### Go

> 源码：[997 Find the Town Judge.go](./997%20Find%20the%20Town%20Judge.go)

```go
// @desc see:https://leetcode.com/problems/find-the-town-judge/description/

func findJudge(n int, trust [][]int) int {
	cnt1 := make([]int, n+1)
	cnt2 := make([]int, n+1)
	for _, t := range trust {
		a, b := t[0], t[1]
		cnt1[a]++
		cnt2[b]++
	}
	for i := 1; i <= n; i++ {
		if cnt1[i] == 0 && cnt2[i] == n-1 {
			return i
		}
	}
	return -1
}
```

### Rust

> 源码：[997 Find the Town Judge.rs](./997%20Find%20the%20Town%20Judge.rs)

```rust
// @desc see:https://leetcode.com/problems/find-the-town-judge/description/

impl Solution {
    pub fn find_judge(n: i32, trust: Vec<Vec<i32>>) -> i32 {
        let mut cnt1 = vec![0; (n + 1) as usize];
        let mut cnt2 = vec![0; (n + 1) as usize];

        for t in trust.iter() {
            let a = t[0] as usize;
            let b = t[1] as usize;
            cnt1[a] += 1;
            cnt2[b] += 1;
        }

        for i in 1..=n as usize {
            if cnt1[i] == 0 && cnt2[i] == (n as usize) - 1 {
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
- 题目来源：[力扣中文 #997](https://leetcode.cn/problems/find-the-town-judge/description/) · [LeetCode #997](https://leetcode.com/problems/find-the-town-judge/description/)。
