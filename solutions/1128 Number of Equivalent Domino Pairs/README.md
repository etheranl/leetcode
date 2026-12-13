# [1128. 等价多米诺骨牌对的数量 (Number of Equivalent Domino Pairs)](https://leetcode.cn/problems/number-of-equivalent-domino-pairs/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`计数`
>
> [力扣中文题面](https://leetcode.cn/problems/number-of-equivalent-domino-pairs/description/) · [LeetCode 英文题面](https://leetcode.com/problems/number-of-equivalent-domino-pairs/description/) | 源码：[JavaScript](./1128%20Number%20of%20Equivalent%20Domino%20Pairs.js) · [Go](./1128%20Number%20of%20Equivalent%20Domino%20Pairs.go) · [Rust](./1128%20Number%20of%20Equivalent%20Domino%20Pairs.rs)

## 题目描述

<p>给你一组多米诺骨牌 <code>dominoes</code> 。</p>

<p>形式上，<code>dominoes[i] = [a, b]</code> 与 <code>dominoes[j] = [c, d]</code> <strong>等价</strong> 当且仅当 (<code>a == c</code> 且 <code>b == d</code>) 或者 (<code>a == d</code> 且 <code>b == c</code>) 。即一张骨牌可以通过旋转 <code>0</code>&nbsp;度或 <code>180</code> 度得到另一张多米诺骨牌。</p>

<p>在&nbsp;<code>0 &lt;= i &lt; j &lt; dominoes.length</code>&nbsp;的前提下，找出满足&nbsp;<code>dominoes[i]</code> 和&nbsp;<code>dominoes[j]</code>&nbsp;等价的骨牌对 <code>(i, j)</code> 的数量。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>dominoes = [[1,2],[2,1],[3,4],[5,6]]
<strong>输出：</strong>1
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>dominoes = [[1,2],[1,2],[1,1],[1,2],[2,2]]
<strong>输出：</strong>3
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= dominoes.length &lt;= 4 * 10<sup>4</sup></code></li>
	<li><code>dominoes[i].length == 2</code></li>
	<li><code>1 &lt;= dominoes[i][j] &lt;= 9</code></li>
</ul>

## 解题思路（中文）

### 方法一：计数

> **思考**
>
> 等价对把 $[a,b]$ 与 $[b,a]$ 视为同一。若对每张牌扫描此前全部牌，时间为平方级。将较小数字放十位、较大放个位，得到 $0$ 到 $99$ 的键，遍历时答案累加该键已出现次数再入表，每张牌只与已见过的等价牌配对一次。

我们可以将每个多米诺骨牌的两个数字按照大小顺序拼接成一个两位数，这样就可以将等价的多米诺骨牌拼接成相同的两位数。例如，`[1, 2]` 和 `[2, 1]` 拼接成的两位数都是 `12`，`[3, 4]` 和 `[4, 3]` 拼接成的两位数都是 `34`。

然后我们遍历所有的多米诺骨牌，用一个哈希表或者一个长度为 $100$ 的数组 $\textit{cnt}$ 记录每个两位数出现的次数。对于每个多米诺骨牌，我们拼接成的两位数为 $x$，那么答案就会增加 $\textit{cnt}[x]$，接着我们将 $\textit{cnt}[x]$ 的值加 $1$。继续遍历下一个多米诺骨牌，就可以统计出所有等价的多米诺骨牌对的数量。

时间复杂度 $O(n)$，空间复杂度 $O(C)$。其中 $n$ 是多米诺骨牌的数量，而 $C$ 是多米诺骨牌中拼接成的两位数的最大数量，即 $100$。

## Solution Explanation (English)

### Solution 1: Counting

> **Thinking**
>
> Pairs treat $[a,b]$ and $[b,a]$ as the same. Scanning all earlier tiles for each new one is quadratic. Pack $\min(a,b)$ in the tens digit and $\max(a,b)$ in the ones, a key in $0..99$. Add the current count of that key to the answer, then increment, so each tile pairs only with equivalents already seen.

We can concatenate the two numbers of each domino in order of size to form a two-digit number, so that equivalent dominoes can be concatenated into the same two-digit number. For example, both `[1, 2]` and `[2, 1]` are concatenated into the two-digit number `12`, and both `[3, 4]` and `[4, 3]` are concatenated into the two-digit number `34`.

Then we traverse all the dominoes, using an array $\textit{cnt}$ of length $100$ to record the number of occurrences of each two-digit number. For each domino, the two-digit number we concatenate is $x$, then the answer will increase by $\textit{cnt}[x]$, and then we add $1$ to the value of $\textit{cnt}[x]$. Continue to traverse the next domino, and we can count the number of all equivalent domino pairs.

The time complexity is $O(n)$, and the space complexity is $O(C)$, where $n$ is the number of dominoes, and $C$ is the maximum number of two-digit numbers concatenated in the dominoes, which is $100$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入多米诺骨牌数组 dominoes"]) --> A["初始化长 100 计数数组 cnt 与答案 ans=0"]
    A --> B["遍历骨牌 [a, b]"]
    B --> C["规范化两位数 key = min(a,b)×10 + max(a,b)"]
    C --> D["ans 累加已出现等价牌数 cnt[key]"]
    D --> E["计数 cnt[key] 加 1"]
    E --> F{"还有下一张骨牌?"}
    F -->|"是"| B
    F -->|"否"| Z(["返回等价对总数 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1128 Number of Equivalent Domino Pairs.js](./1128%20Number%20of%20Equivalent%20Domino%20Pairs.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/number-of-equivalent-domino-pairs/description/
 */

/**
 * @param {number[][]} dominoes
 * @return {number}
 */
function numEquivDominoPairs(dominoes) {
    const cnt = new Array(100).fill(0);
    let ans = 0;
    for (const [a, b] of dominoes){
        const key = a < b ? a * 10 + b : b * 10 + a;
        ans += cnt[key];
        cnt[key]++;
    }
    return ans;
}
```

### Go

> 源码：[1128 Number of Equivalent Domino Pairs.go](./1128%20Number%20of%20Equivalent%20Domino%20Pairs.go)

```go
// @desc see:https://leetcode.com/problems/number-of-equivalent-domino-pairs/description/

func numEquivDominoPairs(dominoes [][]int) (ans int) {
	cnt := [100]int{}
	for _, e := range dominoes {
		x := e[0]*10 + e[1]
		if e[0] > e[1] {
			x = e[1]*10 + e[0]
		}
		ans += cnt[x]
		cnt[x]++
	}
	return
}
```

### Rust

> 源码：[1128 Number of Equivalent Domino Pairs.rs](./1128%20Number%20of%20Equivalent%20Domino%20Pairs.rs)

```rust
// @desc see:https://leetcode.com/problems/number-of-equivalent-domino-pairs/description/

impl Solution {
    pub fn num_equiv_domino_pairs(dominoes: Vec<Vec<i32>>) -> i32 {
        let mut cnt = [0i32; 100];
        let mut ans = 0;

        for d in dominoes {
            let a = d[0] as usize;
            let b = d[1] as usize;
            let key = if a < b { a * 10 + b } else { b * 10 + a };
            ans += cnt[key];
            cnt[key] += 1;
        }

        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1128](https://leetcode.cn/problems/number-of-equivalent-domino-pairs/description/) · [LeetCode #1128](https://leetcode.com/problems/number-of-equivalent-domino-pairs/description/)。
