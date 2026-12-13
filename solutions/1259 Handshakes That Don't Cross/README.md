# [1259. 不相交的握手 (Handshakes That Don't Cross) 🔒](https://leetcode.cn/problems/handshakes-that-dont-cross/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数学`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/handshakes-that-dont-cross/description/) · [LeetCode 英文题面](https://leetcode.com/problems/handshakes-that-dont-cross/description/) | 源码：[JavaScript](./1259%20Handshakes%20That%20Don't%20Cross.js) · [Go](./1259%20Handshakes%20That%20Don't%20Cross.go) · [Rust](./1259%20Handshakes%20That%20Don't%20Cross.rs)

## 题目描述

<p><strong>偶数</strong>&nbsp;个人站成一个圆，总人数为&nbsp;<code>num_people</code>&nbsp;。每个人与除自己外的一个人握手，所以总共会有&nbsp;<code>num_people / 2</code>&nbsp;次握手。</p>

<p>将握手的人之间连线，请你返回连线不会相交的握手方案数。</p>

<p>由于结果可能会很大，请你返回答案 <strong>模</strong>&nbsp;<strong><code>10^9+7</code></strong>&nbsp;后的结果。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>num_people = 2
<strong>输出：</strong>1
</pre>

<p><strong>示例 2：</strong></p>

<p><img alt="" src="./images/5125_example_2.png" style="height: 311px; width: 651px;"></p>

<pre><strong>输入：</strong>num_people = 4
<strong>输出：</strong>2
<strong>解释：</strong>总共有两种方案，第一种方案是 [(1,2),(3,4)] ，第二种方案是 [(2,3),(4,1)] 。
</pre>

<p><strong>示例 3：</strong></p>

<p><img alt="" src="./images/5125_example_3.png" style="height: 992px; width: 664px;"></p>

<pre><strong>输入：</strong>num_people = 6
<strong>输出：</strong>5
</pre>

<p><strong>示例 4：</strong></p>

<pre><strong>输入：</strong>num_people = 8
<strong>输出：</strong>14
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= num_people &lt;= 1000</code></li>
	<li><code>num_people % 2 == 0</code></li>
</ul>

## 解题思路（中文）

### 方法一：记忆化搜索

> **思考**
>
> 偶数个人围圆握手且线段不相交，方案数是卡特兰型递推。 $n \le 1000$，不能逐一画匹配。固定一人后，与之握手的对象把圆分成两个更小的偶数圆，方案数相乘再对所有合法对象求和。
>
> $\textit{dfs}(i)$ 枚举左边偶数个人 $l$，右边 $i-l-2$ 人，记忆化避免重复子圆。模 $10^9+7$ 防止溢出。

我们设计一个函数 $\textit{dfs}(i)$，表示 $i$ 个人的握手方案数。答案为 $\textit{dfs}(n)$。

函数 $\textit{dfs}(i)$ 的执行逻辑如下：

- 如果 $i \lt 2$，那么只有一种握手方案，即不握手，返回 $1$。
- 否则，我们可以枚举第一个人与谁握手，记剩余的左边的人数为 $l$，右边的人数为 $r=i-l-2$，那么有 $\textit{dfs}(i)= \sum_{l=0}^{i-1} \textit{dfs}(l) \times \textit{dfs}(r)$。

为了避免重复计算，我们使用记忆化搜索的方法。

时间复杂度 $O(n^2)$，空间复杂度 $O(n)$。其中 $n$ 为 $\textit{numPeople}$ 的大小。

## Solution Explanation (English)

### Solution 1: Memoization Search

> **Thinking**
>
> An even number of people shake hands on a circle without crossing; the count is Catalan-like. $n \le 1000$ forbids listing matchings. Fix one person: their partner splits the circle into two smaller even instances, and we multiply those counts over every legal partner.
>
> $\textit{dfs}(i)$ tries an even left size $l$ and a right size $i-l-2$. Memoization shares sub-circles. We reduce modulo $10^9+7$.

We design a function $\textit{dfs}(i)$, which represents the number of handshake schemes for $i$ people. The answer is $\textit{dfs}(n)$.

The execution logic of the function $\textit{dfs}(i)$ is as follows:

- If $i \lt 2$, then there is only one handshake scheme, which is not to shake hands, so return $1$.
- Otherwise, we can enumerate who the first person shakes hands with. Let the number of remaining people on the left be $l$, and the number of people on the right be $r=i-l-2$. Then we have $\textit{dfs}(i)= \sum_{l=0}^{i-1} \textit{dfs}(l) \times \textit{dfs}(r)$.

To avoid repeated calculations, we use the method of memoization search.

The time complexity is $O(n^2)$, and the space complexity is $O(n)$, where $n$ is the size of $\textit{numPeople}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入偶数人数 numPeople"]) --> A["定义记忆化函数 dfs(i) 求 i 人方案数"]
    A --> B{"人数 i 小于 2?"}
    B -->|"是"| C["返回空圆或单边方案数 1"]
    B -->|"否"| D["枚举左侧偶数人数 l = 0, 2, ..., i-2"]
    D --> E["累加 dfs(l) * dfs(i-l-2) 并模 1e9+7"]
    E --> F["缓存结果至 f[i]"]
    F --> Z(["返回 dfs(numPeople)"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1259 Handshakes That Don't Cross.js](./1259%20Handshakes%20That%20Don't%20Cross.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/handshakes-that-dont-cross/description/
 */

function numberOfWays(numPeople) {
    const mod = 10 ** 9 + 7;
    const f = Array(numPeople + 1).fill(0);
    const dfs = (i)=>{
        if (i < 2) {
            return 1;
        }
        if (f[i] !== 0) {
            return f[i];
        }
        for(let l = 0; l < i; l += 2){
            const r = i - l - 2;
            f[i] += Number(BigInt(dfs(l)) * BigInt(dfs(r)) % BigInt(mod));
            f[i] %= mod;
        }
        return f[i];
    };
    return dfs(numPeople);
}
```

### Go

> 源码：[1259 Handshakes That Don't Cross.go](./1259%20Handshakes%20That%20Don't%20Cross.go)

```go
// @desc see:https://leetcode.com/problems/handshakes-that-dont-cross/description/

func numberOfWays(numPeople int) int {
	const mod int = 1e9 + 7
	f := make([]int, numPeople+1)
	var dfs func(int) int
	dfs = func(i int) int {
		if i < 2 {
			return 1
		}
		if f[i] != 0 {
			return f[i]
		}
		for l := 0; l < i; l += 2 {
			r := i - l - 2
			f[i] = (f[i] + dfs(l)*dfs(r)) % mod
		}
		return f[i]
	}
	return dfs(numPeople)
}
```

### Rust

> 源码：[1259 Handshakes That Don't Cross.rs](./1259%20Handshakes%20That%20Don't%20Cross.rs)

```rust
// @desc see:https://leetcode.com/problems/handshakes-that-dont-cross/description/

use std::collections::HashMap;

const MOD: i64 = 1_000_000_007;

impl Solution {
    pub fn number_of_ways(num_people: i32) -> i32 {
        let mut memo: HashMap<i32, i64> = HashMap::new();
        memo.insert(2, 2);
        memo.insert(1, 1);
        memo.insert(0, 1);
        Self::dp(num_people / 2, &mut memo) as i32
    }

    fn dp(n: i32, memo: &mut HashMap<i32, i64>) -> i64 {
        if let Some(&res) = memo.get(&n) {
            return res;
        }
        let mut res = 0;
        for i in 0..n {
            res += Self::dp(i, memo) * Self::dp(n - 1 - i, memo);
            res %= MOD;
        }
        memo.insert(n, res);
        res
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [warycat/rustgym](https://github.com/warycat/rustgym)（MIT）。
- 题目来源：[力扣中文 #1259](https://leetcode.cn/problems/handshakes-that-dont-cross/description/) · [LeetCode #1259](https://leetcode.com/problems/handshakes-that-dont-cross/description/)。
