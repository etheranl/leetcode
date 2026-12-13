# [2307. 检查方程中的矛盾之处 (Check for Contradictions in Equations) 🔒](https://leetcode.cn/problems/check-for-contradictions-in-equations/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`深度优先搜索`、`并查集`、`图`、`数组`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/check-for-contradictions-in-equations/description/) · [LeetCode 英文题面](https://leetcode.com/problems/check-for-contradictions-in-equations/description/) | 源码：[JavaScript](./2307%20Check%20for%20Contradictions%20in%20Equations.js) · [Go](./2307%20Check%20for%20Contradictions%20in%20Equations.go) · [Rust](./2307%20Check%20for%20Contradictions%20in%20Equations.rs)

## 题目描述

<p>给你一个由字符串二维数组&nbsp;<code>equations</code> 和实数数组&nbsp;&nbsp;<code>values</code>&nbsp;，其中 <code>equations[i] = [A<sub>i</sub>, B<sub>i</sub>]</code>，<code>values[i]</code> 表示 <code>A<sub>i</sub> / B<sub>i</sub> = values[i]</code>.。</p>

<p>确定方程中是否存在矛盾。<em>如果存在矛盾则返回 <code>true</code>，否则返回 <code>false</code></em>。</p>

<p><b>注意</b>:</p>

<ul>
	<li>当检查两个数字是否相等时，检查它们的&nbsp;<strong>绝对差值&nbsp;</strong>是否小于 <code>10<sup>-5</sup></code>.</li>
	<li>生成的测试用例没有针对精度的用例，即使用 <code>double</code> 就足以解决问题。</li>
</ul>

<p>&nbsp;</p>

<p><strong class="example">示例 1:</strong></p>

<pre>
<strong>输入:</strong> equations = [["a","b"],["b","c"],["a","c"]], values = [3,0.5,1.5]
<strong>输出:</strong> false
<strong>解释:
</strong>给定的方程为: a / b = 3, b / c = 0.5, a / c = 1.5
方程中没有矛盾。满足所有方程的一个可能的分配是:
a = 3, b = 1 和 c = 2.
</pre>

<p><strong class="example">示例 2:</strong></p>

<pre>
<strong>输入:</strong> equations = [["le","et"],["le","code"],["code","et"]], values = [2,5,0.5]
<strong>输出:</strong> true
<strong>解释:</strong>
给定的方程为: le / et = 2, le / code = 5, code / et = 0.5
根据前两个方程，我们得到 code / et = 0.4.
因为第三个方程是 code / et = 0.5, 所以矛盾。
</pre>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>1 &lt;= equations.length &lt;= 100</code></li>
	<li><code>equations[i].length == 2</code></li>
	<li><code>1 &lt;= A<sub>i</sub>.length, B<sub>i</sub>.length &lt;= 5</code></li>
	<li><code>A<sub>i</sub></code>, <code>B<sub>i</sub></code> 由小写英文字母组成。</li>
	<li><code>equations.length == values.length</code></li>
	<li><code>0.0 &lt; values[i] &lt;= 10.0</code></li>
	<li><code>values[i]</code> 小数点后最多 2 位。</li>
</ul>

## 解题思路（中文）

### 方法一：带权并查集

> **思考**
>
> 每个等式给出两个变量的比值。若沿不同路径把同一对变量连起来，比值可能冲突。变量至多两百个，等式至多 $100$ 条，适合并查集维护连通关系。
>
> 将变量映射为整数后，用权值 $w[x]$ 表示 $x$ 到根的比值。合并时按乘法更新权；若两点已在同一集合，则用路径压缩后的权检验 $v \cdot w[a]$ 是否与 $w[b]$ 在误差内一致。出现偏差即存在矛盾。

我们先将字符串转换成从 $0$ 开始的整数，然后遍历所有的等式，将等式中的两个字符串映射成对应的整数 $a$ 和 $b$，如果这两个整数不在同一个集合中，就将它们合并到同一个集合中，并且记录下两个整数的权值，即 $a$ 与 $b$ 的比值。如果这两个整数在同一个集合中，就判断它们的权值是否满足等式，如果不满足就返回 `true`。

时间复杂度 $O(n \log n)$ 或 $O(n \alpha(n))$，空间复杂度 $O(n)$。其中 $n$ 是等式的数量。

相似题目：

- [399. 除法求值](https://github.com/doocs/leetcode/blob/main/solution/0300-0399/0399.Evaluate%20Division/README.md)

## Solution Explanation (English)

### Solution 1: Weighted Union-Find

> **Thinking**
>
> Each equation gives a ratio of two variables. Different paths between the same pair may disagree. There are at most a few hundred variables and $100$ equations, so a union-find structure can keep the components.
>
> Map names to integers and let $w[x]$ be the ratio from $x$ to its root. On union, update weights by multiplication. If two variables already share a root, compare $v \cdot w[a]$ with $w[b]$ within the allowed error. A mismatch is a contradiction.

First, we convert the strings into integers starting from $0$. Then, we traverse all the equations, map the two strings in each equation to the corresponding integers $a$ and $b$. If these two integers are not in the same set, we merge them into the same set and record the weights of the two integers, which is the ratio of $a$ to $b$. If these two integers are in the same set, we check whether their weights satisfy the equation. If not, we return `true`.

The time complexity is $O(n \log n)$ or $O(n \alpha(n))$, and the space complexity is $O(n)$, where $n$ is the number of equations.

Similar problems:

- [399. Evaluate Division](https://github.com/doocs/leetcode/blob/main/solution/0300-0399/0399.Evaluate%20Division/README_EN.md)

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入变量方程 equations 与 values"]) --> A["将变量名映成编号并初始化带权并查集"]
    A --> B["遍历每个等式 (a / b = v)"]
    B --> C{"a 与 b 已在同一连通块?"}
    C -->|"否"| D["按比值 v 合并两集合并更新边权"]
    C -->|"是"| E{"路径压缩后比值误差超限?"}
    E -->|"是"| Z1(["存在矛盾，返回 true"])
    E -->|"否"| B
    D --> B
    B -->|"全部无矛盾"| Z2(["返回 false"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2307 Check for Contradictions in Equations.js](./2307%20Check%20for%20Contradictions%20in%20Equations.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/check-for-contradictions-in-equations/description/
 */

function checkContradictions(equations, values) {
    const d = {};
    let n = 0;
    for (const e of equations){
        for (const s of e){
            if (!(s in d)) {
                d[s] = n;
                n++;
            }
        }
    }
    const p = Array.from({
        length: n
    }, (_, i)=>i);
    const w = Array.from({
        length: n
    }, ()=>1.0);
    const find = (x)=>{
        if (p[x] !== x) {
            const root = find(p[x]);
            w[x] *= w[p[x]];
            p[x] = root;
        }
        return p[x];
    };
    for(let i = 0; i < equations.length; i++){
        const a = d[equations[i][0]];
        const b = d[equations[i][1]];
        const v = values[i];
        const pa = find(a);
        const pb = find(b);
        if (pa !== pb) {
            p[pb] = pa;
            w[pb] = v * w[a] / w[b];
        } else if (Math.abs(v * w[a] - w[b]) >= 1e-5) {
            return true;
        }
    }
    return false;
}
```

### Go

> 源码：[2307 Check for Contradictions in Equations.go](./2307%20Check%20for%20Contradictions%20in%20Equations.go)

```go
// @desc see:https://leetcode.com/problems/check-for-contradictions-in-equations/description/

func checkContradictions(equations [][]string, values []float64) bool {
	d := make(map[string]int)
	n := 0

	for _, e := range equations {
		for _, s := range e {
			if _, ok := d[s]; !ok {
				d[s] = n
				n++
			}
		}
	}

	p := make([]int, n)
	for i := range p {
		p[i] = i
	}

	w := make([]float64, n)
	for i := range w {
		w[i] = 1.0
	}

	var find func(int) int
	find = func(x int) int {
		if p[x] != x {
			root := find(p[x])
			w[x] *= w[p[x]]
			p[x] = root
		}
		return p[x]
	}
	for i, e := range equations {
		a, b := d[e[0]], d[e[1]]
		v := values[i]

		pa, pb := find(a), find(b)
		if pa != pb {
			p[pb] = pa
			w[pb] = v * w[a] / w[b]
		} else if v*w[a]-w[b] >= 1e-5 || w[b]-v*w[a] >= 1e-5 {
			return true
		}
	}

	return false
}
```

### Rust

> 源码：[2307 Check for Contradictions in Equations.rs](./2307%20Check%20for%20Contradictions%20in%20Equations.rs)

```rust
// @desc see:https://leetcode.com/problems/check-for-contradictions-in-equations/description/

use std::collections::HashMap;

impl Solution {
    pub fn check_contradictions(equations: Vec<Vec<String>>, values: Vec<f64>) -> bool {
        fn find(x: usize, p: &mut [usize], w: &mut [f64]) -> usize {
            if p[x] != x {
                let root = find(p[x], p, w);
                w[x] *= w[p[x]];
                p[x] = root;
            }
            p[x]
        }

        let mut d: HashMap<String, usize> = HashMap::new();
        let mut n = 0usize;
        for e in &equations {
            for s in e {
                if !d.contains_key(s) {
                    d.insert(s.clone(), n);
                    n += 1;
                }
            }
        }

        let mut p: Vec<usize> = (0..n).collect();
        let mut w = vec![1.0f64; n];

        for (i, e) in equations.iter().enumerate() {
            let a = d[&e[0]];
            let b = d[&e[1]];
            let v = values[i];
            let pa = find(a, &mut p, &mut w);
            let pb = find(b, &mut p, &mut w);
            if pa != pb {
                p[pb] = pa;
                w[pb] = v * w[a] / w[b];
            } else if (v * w[a] - w[b]).abs() >= 1e-5 {
                return true;
            }
        }

        false
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2307](https://leetcode.cn/problems/check-for-contradictions-in-equations/description/) · [LeetCode #2307](https://leetcode.com/problems/check-for-contradictions-in-equations/description/)。
