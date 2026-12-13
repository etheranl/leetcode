# [2782. 唯一类别的数量 (Number of Unique Categories) 🔒](https://leetcode.cn/problems/number-of-unique-categories/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`并查集`、`计数`、`交互`
>
> [力扣中文题面](https://leetcode.cn/problems/number-of-unique-categories/description/) · [LeetCode 英文题面](https://leetcode.com/problems/number-of-unique-categories/description/) | 源码：[JavaScript](./2782%20Number%20of%20Unique%20Categories.js) · [Go](./2782%20Number%20of%20Unique%20Categories.go) · [Rust](./2782%20Number%20of%20Unique%20Categories.rs)

## 题目描述

<p>现给定一个整数 <code>n</code> 和一个 <code>CategoryHandler</code> 类的对象 <code>categoryHandler</code> 。</p>

<p>有 <code>n&nbsp;</code> 个元素，编号从 <code>0</code> 到 <code>n - 1</code>。每个元素都有一个类别，你的任务是找出唯一类别的数量。</p>

<p><code>CategoryHandler</code> 类包含以下方法，可能对你有帮助：</p>

<ul>
	<li><code>boolean haveSameCategory(integer a, integer b)</code>：如果 <code>a</code> 和 <code>b</code> 属于相同的类别，则返回 <code>true</code>，否则返回 <code>false</code>。同时，如果 <code>a</code> 或 <code>b</code> 不是有效的数字（即大于等于 <code>n</code> 或小于 <code>0</code>），它也会返回 <code>false</code>。</li>
</ul>

<p>返回&nbsp;<em>唯一类别的数量</em>。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<b>输入：</b>n = 6, categoryHandler = [1,1,2,2,3,3]
<strong>输出：</strong>3
<b>解释：</b>这个示例中有 6 个元素。前两个元素属于类别 1，接下来两个属于类别 2，最后两个元素属于类别 3。所以有 3 个唯一类别。
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<b>输入：</b>n = 5, categoryHandler = [1,2,3,4,5]
<b>输出：</b>5
<b>解释：</b>这个示例中有 5 个元素。每个元素属于一个唯一的类别。所以有 5 个唯一类别。
</pre>

<p><strong class="example">示例 3：</strong></p>

<pre>
<b>输入：</b>n = 3, categoryHandler = [1,1,1]
<b>输出：</b>1
<b>解释：</b>这个示例中有 3 个元素。它们全部属于同一个类别。所以只有 1 个唯一类别。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 100</code></li>
</ul>

## 解题思路（中文）

### 方法一：并查集

> **思考**
>
> 只能通过询问 $\textit{haveSameCategory}(a,b)$ 判断两类是否相同，求不同类别数。把每个下标当一类再去重，最坏询问次数为平方，与 $n\le 100$ 相符。
>
> 并查集维护已知同类：对每对下标询问一次，相同则合并。最后统计仍指向自己的根的个数。

我们用并查集来维护相同类别的元素，接下来枚举所有的元素对，如果两个元素属于相同的类别，那么就将它们合并到同一个集合中。最后统计并查集中有多少个集合，就是答案。

时间复杂度 $O(n^2 \alpha(n))$，空间复杂度 $O(n)$。其中 $n$ 是元素的个数，而 $\alpha$ 是阿克曼函数的反函数。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Equality of categories is available only through $\textit{haveSameCategory}(a,b)$; we want the number of distinct categories. Treating each index as its own class and merging is quadratic, which matches $n\le 100$.
>
> A disjoint-set union keeps known equals: query every pair and union on a yes. The number of roots that still point to themselves is the answer.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入类别数 n 与交互器 categoryHandler"]) --> A["初始化并查集父数组 p[i] = i"]
    A --> B["双重循环枚举所有元素对 (a, b)"]
    B --> C{"haveSameCategory(a, b) 返回真?"}
    C -->|"是"| D["在并查集中合并 find(a) 与 find(b)"]
    C -->|"否"| E{"是否枚举完所有数对?"}
    D --> E
    E -->|"否"| B
    E -->|"是"| Z(["统计满足 p[i] == i 的根节点数并返回"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2782 Number of Unique Categories.js](./2782%20Number%20of%20Unique%20Categories.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/number-of-unique-categories/description/
 */

function numberOfCategories(n, categoryHandler) {
    const p = new Array(n).fill(0).map((_, i)=>i);
    const find = (x)=>{
        if (p[x] !== x) {
            p[x] = find(p[x]);
        }
        return p[x];
    };
    for(let a = 0; a < n; ++a){
        for(let b = a + 1; b < n; ++b){
            if (categoryHandler.haveSameCategory(a, b)) {
                p[find(a)] = find(b);
            }
        }
    }
    let ans = 0;
    for(let i = 0; i < n; ++i){
        if (i === p[i]) {
            ++ans;
        }
    }
    return ans;
}
```

### Go

> 源码：[2782 Number of Unique Categories.go](./2782%20Number%20of%20Unique%20Categories.go)

```go
// @desc see:https://leetcode.com/problems/number-of-unique-categories/description/

/**
 * Definition for a category handler.
 * type CategoryHandler interface {
 *  HaveSameCategory(int, int) bool
 * }
 */
func numberOfCategories(n int, categoryHandler CategoryHandler) (ans int) {
	p := make([]int, n)
	for i := range p {
		p[i] = i
	}
	var find func(int) int
	find = func(x int) int {
		if p[x] != x {
			p[x] = find(p[x])
		}
		return p[x]
	}
	for a := 0; a < n; a++ {
		for b := a + 1; b < n; b++ {
			if categoryHandler.HaveSameCategory(a, b) {
				p[find(a)] = find(b)
			}
		}
	}
	for i, x := range p {
		if i == x {
			ans++
		}
	}
	return
}
```

### Rust

> 源码：[2782 Number of Unique Categories.rs](./2782%20Number%20of%20Unique%20Categories.rs)

```rust
// @desc see:https://leetcode.com/problems/number-of-unique-categories/description/

pub struct CategoryHandler;

impl CategoryHandler {
    pub fn have_same_category(&self, _a: i32, _b: i32) -> bool {
        false
    }
}

impl Solution {
    pub fn number_of_categories(n: i32, category_handler: &CategoryHandler) -> i32 {
        let n = n as usize;
        let mut p: Vec<usize> = (0..n).collect();

        fn find(p: &mut [usize], mut x: usize) -> usize {
            while p[x] != x {
                p[x] = p[p[x]];
                x = p[x];
            }
            x
        }

        for a in 0..n {
            for b in (a + 1)..n {
                if find(&mut p, a) != find(&mut p, b)
                    && category_handler.have_same_category(a as i32, b as i32)
                {
                    let ra = find(&mut p, a);
                    let rb = find(&mut p, b);
                    p[ra] = rb;
                }
            }
        }
        p.iter().enumerate().filter(|&(i, &x)| i == x).count() as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2782](https://leetcode.cn/problems/number-of-unique-categories/description/) · [LeetCode #2782](https://leetcode.com/problems/number-of-unique-categories/description/)。
