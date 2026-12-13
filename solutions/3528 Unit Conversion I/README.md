# [3528. 单位转换 I (Unit Conversion I)](https://leetcode.cn/problems/unit-conversion-i/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`深度优先搜索`、`广度优先搜索`、`图`
>
> [力扣中文题面](https://leetcode.cn/problems/unit-conversion-i/description/) · [LeetCode 英文题面](https://leetcode.com/problems/unit-conversion-i/description/) | 源码：[JavaScript](./3528%20Unit%20Conversion%20I.js) · [Go](./3528%20Unit%20Conversion%20I.go) · [Rust](./3528%20Unit%20Conversion%20I.rs)

## 题目描述

<p>有 <code>n</code> 种单位，编号从 <code>0</code> 到 <code>n - 1</code>。给你一个二维整数数组 <code>conversions</code>，长度为 <code>n - 1</code>，其中 <code>conversions[i] = [sourceUnit<sub>i</sub>, targetUnit<sub>i</sub>, conversionFactor<sub>i</sub>]</code>&nbsp;，表示一个&nbsp;<code>sourceUnit<sub>i</sub></code> 类型的单位等于 <code>conversionFactor<sub>i</sub></code> 个 <code>targetUnit<sub>i</sub></code> 类型的单位。</p>

<p>请你返回一个长度为 <code>n</code> 的数组 <code>baseUnitConversion</code>，其中 <code>baseUnitConversion[i]</code> 表示 <strong>一个</strong> 0 类型单位等于多少个 i 类型单位。由于结果可能很大，请返回每个 <code>baseUnitConversion[i]</code> 对 <code>10<sup>9</sup> + 7</code> 取模后的值。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">conversions = [[0,1,2],[1,2,3]]</span></p>

<p><strong>输出：</strong> <span class="example-io">[1,2,6]</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>使用 <code>conversions[0]</code>：将一个 0 类型单位转换为 2 个 1 类型单位。</li>
	<li>使用&nbsp;<code>conversions[0]</code>&nbsp;和&nbsp;<code>conversions[1]</code>&nbsp;将一个 0 类型单位转换为 6 个 2 类型单位。</li>
</ul>
<img alt="" src="./images/1745660099-FZhVTM-example1.png" style="width: 545px; height: 119px;" /></div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">conversions = [[0,1,2],[0,2,3],[1,3,4],[1,4,5],[2,5,2],[4,6,3],[5,7,4]]</span></p>

<p><strong>输出：</strong> <span class="example-io">[1,2,3,8,10,6,30,24]</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>使用 <code>conversions[0]</code>&nbsp;将一个 0 类型单位转换为 2 个 1 类型单位。</li>
	<li>使用 <code>conversions[1]</code>&nbsp;将一个 0 类型单位转换为 3 个 2 类型单位。</li>
	<li>使用 <code>conversions[0]</code> 和 <code>conversions[2]</code>&nbsp;将一个 0 类型单位转换为 8 个 3 类型单位。</li>
	<li>使用 <code>conversions[0]</code> 和 <code>conversions[3]</code>&nbsp;将一个 0 类型单位转换为 10 个 4 类型单位。</li>
	<li>使用 <code>conversions[1]</code> 和 <code>conversions[4]</code>&nbsp;将一个 0 类型单位转换为 6 个 5 类型单位。</li>
	<li>使用 <code>conversions[0]</code>、<code>conversions[3]</code> 和 <code>conversions[5]</code>&nbsp;将一个 0 类型单位转换为 30 个 6 类型单位。</li>
	<li>使用 <code>conversions[1]</code>、<code>conversions[4]</code> 和 <code>conversions[6]</code>&nbsp;将一个 0 类型单位转换为 24 个 7 类型单位。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= n &lt;= 10<sup>5</sup></code></li>
	<li><code>conversions.length == n - 1</code></li>
	<li><code>0 &lt;= sourceUnit<sub>i</sub>, targetUnit<sub>i</sub> &lt; n</code></li>
	<li><code>1 &lt;= conversionFactor<sub>i</sub> &lt;= 10<sup>9</sup></code></li>
	<li>保证单位&nbsp;0 可以通过&nbsp;<strong>唯一&nbsp;</strong>的转换路径（不需要反向转换）转换为任何其他单位。</li>
</ul>

## 解题思路（中文）

### 方法一：DFS

> **思考**
>
> 转换关系有 $n-1$ 条且从 $0$ 可达唯一路径，故为一棵以 $0$ 为根的有向树。所求为 $1$ 个单位 $0$ 等于多少个单位 $i$。
>
> 邻接表存倍乘因子，从根 DFS 累乘并对 $10^9+7$ 取模，即可写下 $\textit{ans}[i]$。

由于题目保证了单位 0 可以通过唯一的转换路径转换为其他单位，因此我们可以使用深度优先搜索（DFS）来遍历所有单位的转换关系。另外，由于 $\textit{conversions}$ 数组的长度为 $n - 1$，表示有 $n - 1$ 条转换关系，因此我们可以将单位转换关系看作一棵树，根节点为单位 0，其他节点为其他单位。

我们可以用一个邻接表 $g$ 来表示单位转换关系，其中 $g[i]$ 表示单位 $i$ 可以转换到的单位和对应的转换因子。

然后，我们从根节点 $0$ 开始进行深度优先搜索，即调函数 $\textit{dfs}(s, \textit{mul})$，其中 $s$ 表示当前单位， $\textit{mul}$ 表示从单位 $0$ 转换到单位 $s$ 的转换因子。初始时 $s = 0$, $\textit{mul} = 1$。在每次递归中，我们将当前单位 $s$ 的转换因子 $\textit{mul}$ 存储到答案数组中，然后遍历当前单位 $s$ 的所有邻接单位 $t$，递归调用 $\textit{dfs}(t, \textit{mul} \times w \mod (10^9 + 7))$，其中 $w$ 为单位 $s$ 转换到单位 $t$ 的转换因子。

最后，我们返回答案数组即可。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为单位的数量。

## Solution Explanation (English)

### Solution 1: DFS

> **Thinking**
>
> There are $n-1$ conversions and a unique path from $0$, so the graph is a tree rooted at $0$. We need how many units of $i$ equal one unit of $0$.
>
> Store multipliers in an adjacency list and DFS from the root, multiplying modulo $10^9+7$ into $\textit{ans}[i]$.

Since the problem guarantees that unit 0 can be converted to any other unit through a unique conversion path, we can use Depth-First Search (DFS) to traverse all unit conversion relationships. Additionally, since the length of the $\textit{conversions}$ array is $n - 1$, representing $n - 1$ conversion relationships, we can treat the unit conversion relationships as a tree, where the root node is unit 0, and the other nodes are the other units.

We can use an adjacency list $g$ to represent the unit conversion relationships, where $g[i]$ represents the units that unit $i$ can convert to and the corresponding conversion factors.

Then, we start the DFS from the root node $0$, i.e., call the function $\textit{dfs}(s, \textit{mul})$, where $s$ represents the current unit, and $\textit{mul}$ represents the conversion factor from unit $0$ to unit $s$. Initially, $s = 0$, $\textit{mul} = 1$. In each recursion, we store the conversion factor $\textit{mul}$ of the current unit $s$ into the answer array, then traverse all adjacent units $t$ of the current unit $s$, and recursively call $\textit{dfs}(t, \textit{mul} \times w \mod (10^9 + 7))$, where $w$ is the conversion factor from unit $s$ to unit $t$.

Finally, we return the answer array.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the number of units.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入转换数组 conversions"]) --> A["建以单位 0 为根的带权有向树"]
    A --> B["初始化 ans[0] = 1 并启动 DFS"]
    B --> C["沿有向边累乘权重并取模 10^9 + 7"]
    C --> D["记录到达每个单位的倍率 ans[t]"]
    D --> Z(["返回全单位转换结果数组"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3528 Unit Conversion I.js](./3528%20Unit%20Conversion%20I.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/unit-conversion-i/description/
 */

/**
 * @param {number[][]} conversions
 * @return {number[]}
 */
function baseUnitConversions(conversions) {
    const mod = BigInt(1e9 + 7);
    const n = conversions.length + 1;
    const g = Array.from({
        length: n
    }, ()=>[]);
    for (const [s, t, w] of conversions){
        g[s].push({
            t,
            w
        });
    }
    const ans = Array(n).fill(0);
    const dfs = (s, mul)=>{
        ans[s] = mul;
        for (const { t, w } of g[s]){
            dfs(t, Number(BigInt(mul) * BigInt(w) % mod));
        }
    };
    dfs(0, 1);
    return ans;
}
```

### Go

> 源码：[3528 Unit Conversion I.go](./3528%20Unit%20Conversion%20I.go)

```go
// @desc see:https://leetcode.com/problems/unit-conversion-i/description/

func baseUnitConversions(conversions [][]int) []int {
	const mod = int(1e9 + 7)
	n := len(conversions) + 1

	g := make([][]struct{ t, w int }, n)
	for _, e := range conversions {
		s, t, w := e[0], e[1], e[2]
		g[s] = append(g[s], struct{ t, w int }{t, w})
	}

	ans := make([]int, n)

	var dfs func(s int, mul int)
	dfs = func(s int, mul int) {
		ans[s] = mul
		for _, e := range g[s] {
			dfs(e.t, mul*e.w%mod)
		}
	}

	dfs(0, 1)
	return ans
}
```

### Rust

> 源码：[3528 Unit Conversion I.rs](./3528%20Unit%20Conversion%20I.rs)

```rust
// @desc see:https://leetcode.com/problems/unit-conversion-i/description/

impl Solution {
    pub fn base_unit_conversions(conversions: Vec<Vec<i32>>) -> Vec<i32> {
        const MODULUS: u64 = 1_000_000_007;

        let n = conversions.len() + 1;
        let mut graph = vec![Vec::new(); n].into_boxed_slice();

        for conversion in conversions {
            let [source, target, factor] = conversion.try_into().ok().unwrap();

            graph[source.cast_unsigned() as usize].push((target.cast_unsigned(), factor.cast_unsigned()));
        }

        let mut stack = Vec::new();
        let mut node = 0;
        let mut value = 1;
        let mut result = vec![0; n];

        loop {
            result[node] = value as _;

            for &(child, factor) in &graph[node] {
                stack.push((child, ((value * u64::from(factor)) % MODULUS) as u32));
            }

            if let Some(next) = stack.pop() {
                node = next.0 as usize;
                value = u64::from(next.1);
            } else {
                break;
            }
        }

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3528](https://leetcode.cn/problems/unit-conversion-i/description/) · [LeetCode #3528](https://leetcode.com/problems/unit-conversion-i/description/)。
