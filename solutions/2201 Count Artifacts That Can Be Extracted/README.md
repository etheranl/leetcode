# [2201. 统计可以提取的工件 (Count Artifacts That Can Be Extracted)](https://leetcode.cn/problems/count-artifacts-that-can-be-extracted/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`模拟`
>
> [力扣中文题面](https://leetcode.cn/problems/count-artifacts-that-can-be-extracted/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-artifacts-that-can-be-extracted/description/) | 源码：[JavaScript](./2201%20Count%20Artifacts%20That%20Can%20Be%20Extracted.js) · [Go](./2201%20Count%20Artifacts%20That%20Can%20Be%20Extracted.go) · [Rust](./2201%20Count%20Artifacts%20That%20Can%20Be%20Extracted.rs)

## 题目描述

<p>存在一个 <code>n x n</code> 大小、下标从 <strong>0</strong> 开始的网格，网格中埋着一些工件。给你一个整数 <code>n</code> 和一个下标从 <strong>0</strong> 开始的二维整数数组 <code>artifacts</code> ，<code>artifacts</code> 描述了矩形工件的位置，其中 <code>artifacts[i] = [r1<sub>i</sub>, c1<sub>i</sub>, r2<sub>i</sub>, c2<sub>i</sub>]</code> 表示第 <code>i</code> 个工件在子网格中的填埋情况：</p>

<ul>
	<li><code>(r1<sub>i</sub>, c1<sub>i</sub>)</code> 是第 <code>i</code> 个工件 <strong>左上</strong> 单元格的坐标，且</li>
	<li><code>(r2<sub>i</sub>, c2<sub>i</sub>)</code> 是第 <code>i</code> 个工件 <strong>右下</strong> 单元格的坐标。</li>
</ul>

<p>你将会挖掘网格中的一些单元格，并清除其中的填埋物。如果单元格中埋着工件的一部分，那么该工件这一部分将会裸露出来。如果一个工件的所有部分都都裸露出来，你就可以提取该工件。</p>

<p>给你一个下标从 <strong>0</strong> 开始的二维整数数组 <code>dig</code> ，其中 <code>dig[i] = [r<sub>i</sub>, c<sub>i</sub>]</code> 表示你将会挖掘单元格 <code>(r<sub>i</sub>, c<sub>i</sub>)</code> ，返回你可以提取的工件数目。</p>

<p>生成的测试用例满足：</p>

<ul>
	<li>不存在重叠的两个工件。</li>
	<li>每个工件最多只覆盖 <code>4</code> 个单元格。</li>
	<li><code>dig</code> 中的元素互不相同。</li>
</ul>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>
<img alt="" src="./images/untitled-diagram.jpg" style="width: 216px; height: 216px;">
<pre><strong>输入：</strong>n = 2, artifacts = [[0,0,0,0],[0,1,1,1]], dig = [[0,0],[0,1]]
<strong>输出：</strong>1
<strong>解释：</strong> 
不同颜色表示不同的工件。挖掘的单元格用 'D' 在网格中进行标记。
有 1 个工件可以提取，即红色工件。
蓝色工件在单元格 (1,1) 的部分尚未裸露出来，所以无法提取该工件。
因此，返回 1 。
</pre>

<p><strong>示例 2：</strong></p>
<img alt="" src="./images/untitled-diagram-1.jpg" style="width: 216px; height: 216px;">
<pre><strong>输入：</strong>n = 2, artifacts = [[0,0,0,0],[0,1,1,1]], dig = [[0,0],[0,1],[1,1]]
<strong>输出：</strong>2
<strong>解释：</strong>红色工件和蓝色工件的所有部分都裸露出来（用 'D' 标记），都可以提取。因此，返回 2 。 
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 1000</code></li>
	<li><code>1 &lt;= artifacts.length, dig.length &lt;= min(n<sup>2</sup>, 10<sup>5</sup>)</code></li>
	<li><code>artifacts[i].length == 4</code></li>
	<li><code>dig[i].length == 2</code></li>
	<li><code>0 &lt;= r1<sub>i</sub>, c1<sub>i</sub>, r2<sub>i</sub>, c2<sub>i</sub>, r<sub>i</sub>, c<sub>i</sub> &lt;= n - 1</code></li>
	<li><code>r1<sub>i</sub> &lt;= r2<sub>i</sub></code></li>
	<li><code>c1<sub>i</sub> &lt;= c2<sub>i</sub></code></li>
	<li>不存在重叠的两个工件</li>
	<li>每个工件 <strong>最多</strong> 只覆盖 <code>4</code> 个单元格</li>
	<li><code>dig</code> 中的元素互不相同</li>
</ul>

## 解题思路（中文）

### 方法一：哈希表

> **思考**
>
> 一件文物可取出，当且仅当其矩形内每个格子都已被挖到。若对每次挖掘都去改写 $n \times n$ 网格，再对每件文物扫描其格子， $n \le 10^3$ 且挖掘次数可达 $10^5$，网格本身可以承受，但文物至多占四个格子，不必真的铺开整张图。
>
> 挖掘位置互不相同，适合放入哈希集合 $s$。对每件文物枚举其 $[r_1, r_2] \times [c_1, c_2]$ 中的格子，全部落在 $s$ 中则答案加一。文物格子总数与挖掘次数同阶，时间 $O(m+k)$。

我们可以用哈希表 $s$ 记录所有挖掘的单元格，然后遍历所有工件，判断工件的所有部分是否都在哈希表中，若是则可以提取该工件，答案加一。

时间复杂度 $O(m + k)$，空间复杂度 $O(k)$。其中 $m$ 是工件的数量，而 $k$ 是挖掘的单元格的数量。

## Solution Explanation (English)

### Solution 1: Hash Table

> **Thinking**
>
> An artifact can be extracted only when every cell of its rectangle has been dug. Writing each dig into an $n \times n$ grid and then scanning each artifact works for $n \le 10^3$, but every artifact occupies at most four cells, so a full grid is unnecessary.
>
> Put the distinct dig cells into a hash set $s$. For each artifact, enumerate $[r_1, r_2] \times [c_1, c_2]$ and count it if every cell lies in $s$. The total cell checks are on the order of the number of artifacts plus digs.

We can use a hash table $s$ to record all the excavated cells, then traverse all the workpieces, and check whether all parts of the workpiece are in the hash table. If so, we can extract the workpiece, and the answer is increased by one.

The time complexity is $O(m + k)$, and the space complexity is $O(k)$, where $m$ is the number of workpieces, and $k$ is the number of excavated cells.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 n、artifacts 与 dig"]) --> A["将已挖掘坐标 (x, y) 编码为 x × n + y 存入集合 s"]
    A --> B["遍历每个工件矩形 [x1, y1, x2, y2]"]
    B --> C["枚举矩形内全部格子并检查是否均在 s 中"]
    C -->|"全部已挖"| D["ans 加 1"]
    C -->|"存在未挖"| B
    D --> B
    B -->|"遍历结束"| Z(["返回可提取工件数 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2201 Count Artifacts That Can Be Extracted.js](./2201%20Count%20Artifacts%20That%20Can%20Be%20Extracted.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-artifacts-that-can-be-extracted/description/
 */

/**
 * @param {number} n
 * @param {number[][]} artifacts
 * @param {number[][]} dig
 * @return {number}
 */
function digArtifacts(n, artifacts, dig) {
    const s = new Set();
    for (const [x, y] of dig){
        s.add(x * n + y);
    }
    let ans = 0;
    const check = (a)=>{
        const [x1, y1, x2, y2] = a;
        for(let x = x1; x <= x2; ++x){
            for(let y = y1; y <= y2; ++y){
                if (!s.has(x * n + y)) {
                    return 0;
                }
            }
        }
        return 1;
    };
    for (const a of artifacts){
        ans += check(a);
    }
    return ans;
}
```

### Go

> 源码：[2201 Count Artifacts That Can Be Extracted.go](./2201%20Count%20Artifacts%20That%20Can%20Be%20Extracted.go)

```go
// @desc see:https://leetcode.com/problems/count-artifacts-that-can-be-extracted/description/

func digArtifacts(n int, artifacts [][]int, dig [][]int) (ans int) {
	s := map[int]bool{}
	for _, p := range dig {
		s[p[0]*n+p[1]] = true
	}
	check := func(a []int) int {
		x1, y1, x2, y2 := a[0], a[1], a[2], a[3]
		for x := x1; x <= x2; x++ {
			for y := y1; y <= y2; y++ {
				if !s[x*n+y] {
					return 0
				}
			}
		}
		return 1
	}
	for _, a := range artifacts {
		ans += check(a)
	}
	return
}
```

### Rust

> 源码：[2201 Count Artifacts That Can Be Extracted.rs](./2201%20Count%20Artifacts%20That%20Can%20Be%20Extracted.rs)

```rust
// @desc see:https://leetcode.com/problems/count-artifacts-that-can-be-extracted/description/

use std::collections::HashSet;

impl Solution {
    pub fn dig_artifacts(n: i32, artifacts: Vec<Vec<i32>>, dig: Vec<Vec<i32>>) -> i32 {
        let mut s: HashSet<i32> = HashSet::new();
        for p in dig {
            s.insert(p[0] * n + p[1]);
        }
        let check = |a: &[i32]| -> i32 {
            let x1 = a[0];
            let y1 = a[1];
            let x2 = a[2];
            let y2 = a[3];
            for x in x1..=x2 {
                for y in y1..=y2 {
                    if !s.contains(&(x * n + y)) {
                        return 0;
                    }
                }
            }
            1
        };
        let mut ans = 0;
        for a in artifacts {
            ans += check(&a);
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2201](https://leetcode.cn/problems/count-artifacts-that-can-be-extracted/description/) · [LeetCode #2201](https://leetcode.com/problems/count-artifacts-that-can-be-extracted/description/)。
