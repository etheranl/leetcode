# [4136. 使数组变为回文数组的最少操作次数 (Minimum Operations to Make Array Palindromic)](https://leetcode.cn/problems/minimum-operations-to-make-array-palindromic/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`Algorithms`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-operations-to-make-array-palindromic/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-operations-to-make-array-palindromic/description/) | 源码：[JavaScript](./4136%20Minimum%20Operations%20to%20Make%20Array%20Palindromic.js) · [Go](./4136%20Minimum%20Operations%20to%20Make%20Array%20Palindromic.go) · [Rust](./4136%20Minimum%20Operations%20to%20Make%20Array%20Palindromic.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code>。</p>

<p>你可以执行下述操作 <strong>任意</strong> 次（包括零次）：</p>

<ul>
	<li>选择两个整数 <code>x</code> 和 <code>y</code>，将 <code>nums</code> 中所有值为 <code>x</code> 的元素替换为 <code>y</code>。</li>
</ul>

<p>返回将 <code>nums</code> 变成 <strong>回文数组</strong> 所需的 <strong>最少</strong>操作次数。</p>

<p>如果一个数组从左到右和从右到左读取的结果相同，则称它为 <strong>回文数组</strong>。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,2,3,3,1,4]</span></p>

<p><strong>输出：</strong> <span class="example-io">2</span></p>

<p><strong>解释：</strong></p>

<p>以下是一种将 <code>nums</code> 变成回文数组的操作序列：</p>

<ul>
	<li>选择 <code>x = 1</code> 和 <code>y = 4</code>，将 <code>nums</code> 变为 <code>[4, 2, 3, 3, 4, 4]</code>。</li>
	<li>选择 <code>x = 2</code> 和 <code>y = 4</code>，将 <code>nums</code> 变为 <code>[4, 4, 3, 3, 4, 4]</code>，这是一个回文数组。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,2,3,4,5]</span></p>

<p><strong>输出：</strong> <span class="example-io">2</span></p>

<p><strong>解释：</strong></p>

<p>以下是一种将 <code>nums</code> 变成回文数组的操作序列：</p>

<ul>
	<li>选择 <code>x = 1</code> 和 <code>y = 5</code>，将 <code>nums</code> 变为 <code>[5, 2, 3, 4, 5]</code>。</li>
	<li>选择 <code>x = 4</code> 和 <code>y = 2</code>，将 <code>nums</code> 变为 <code>[5, 2, 3, 2, 5]</code>，这是一个回文数组。</li>
</ul>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [3,4,3]</span></p>

<p><strong>输出：</strong> <span class="example-io">0</span></p>

<p><strong>解释：</strong></p>

<p><code>nums</code> 已经是一个回文数组。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：并查集

> **思考**
>
> $n$ 达到 $10^5$，数值达到 $10^9$。一次操作会把某个值的全部出现都改掉，按位置单独替换和这个效果对不上。
>
> 回文只要求每一对对称位置最终相等。操作改的是数值本身，一个数值要么整组保留，要么整组换成另一个数值。
>
> 因此 $\textit{nums}[i]$ 与 $\textit{nums}[n-1-i]$ 不相等时，这两个值必须变成同一个值。要求可以传递，连在一起的值形成一个连通块。块里有 $s$ 个不同的值，就需要 $s-1$ 次替换。已经相等的对称位置不产生新的要求。
>
> 用并查集记录这些值。一对位置的两个根不同就合并，并计一次操作；根相同说明它们已经在同一个块里。数值太大，父节点放在哈希表中，查找时做路径压缩。奇数长度的正中间没有配对，循环只处理 $n/2$ 对。

回文要求下标 $i$ 与 $n-1-i$ 最终相等。一次操作把某个值的全部出现改成另一个值，所以要合并的是数值。

从两端向中间扫描。若 $\textit{nums}[i]=\textit{nums}[n-1-i]$，这一对已经满足。否则这两个值必须变成同一个值，在并查集里合并它们所在的集合。两个根不同才合并，并把答案加 $1$。同一组值被多对位置重复要求时，根已经相同，不会重复计数。一个连通块含有 $s$ 个不同的值时，合并次数恰好是 $s-1$。

时间复杂度 $O(n\alpha(n))$，空间复杂度 $O(n)$。其中 $n$ 是 $\textit{nums}$ 的长度， $\alpha$ 是阿克曼函数的反函数。

## Solution Explanation (English)

### Solution 1: Union-Find

> **Thinking**
>
> $n$ reaches $10^5$ and the values reach $10^9$. One operation rewrites every occurrence of a value, so changing positions one by one does not match that effect.
>
> A palindrome only requires each symmetric pair to end up equal. The operation changes a value as a whole: it stays, or every occurrence becomes another value.
>
> Thus an unequal pair $\textit{nums}[i]$ and $\textit{nums}[n-1-i]$ means those two values must become the same. The requirement is transitive, so linked values form a component. A component of $s$ distinct values needs $s-1$ replacements. A pair that is already equal adds no requirement.
>
> Union-find records these values. If the two roots of a pair differ, link them and count one operation. Equal roots mean they are already in the same component. The values are too large for an array of parents, so the parents live in a hash map and finds use path compression. The middle cell of an odd-length array has no partner, and the loop covers only $n/2$ pairs.

A palindrome requires index $i$ and index $n-1-i$ to end up equal. One operation rewrites every occurrence of a value, so the values are what get merged.

Scan from both ends toward the middle. If $\textit{nums}[i]=\textit{nums}[n-1-i]$, that pair is already satisfied. Otherwise the two values must become one value, so merge their sets in the union-find structure. Link them only when their roots differ, and add $1$ to the answer. When several positions repeat the same group of values, the roots are already equal and the merge is not counted again. A component of $s$ distinct values produces exactly $s-1$ merges.

The time complexity is $O(n\alpha(n))$, and the space complexity is $O(n)$, where $n$ is the length of $\textit{nums}$ and $\alpha$ is the inverse Ackermann function.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["初始化映射表并查集 p"]
    A --> B["遍历对称位置对 (nums[i], nums[n - 1 - i])"]
    B --> C{"两个对称元素值不相等?"}
    C -->|"是"| D["查找各自集合根并用并查集合并两值"]
    C -->|"否"| B
    D --> E["成功合并两个不同连通块时总操作次数 ans 加 1"]
    E --> B
    B -->|"遍历至中点"| Z(["返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[4136 Minimum Operations to Make Array Palindromic.js](./4136%20Minimum%20Operations%20to%20Make%20Array%20Palindromic.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-operations-to-make-array-palindromic/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function minOperations(nums) {
    const p = new Map();
    const find = (x)=>{
        if (!p.has(x)) {
            p.set(x, x);
        }
        if (p.get(x) !== x) {
            p.set(x, find(p.get(x)));
        }
        return p.get(x);
    };
    let ans = 0;
    const n = nums.length;
    for(let i = 0; i < n / 2; i++){
        const x = nums[i], y = nums[n - i - 1];
        if (x !== y) {
            const px = find(x), py = find(y);
            if (px !== py) {
                p.set(px, py);
                ans++;
            }
        }
    }
    return ans;
}
```

### Go

> 源码：[4136 Minimum Operations to Make Array Palindromic.go](./4136%20Minimum%20Operations%20to%20Make%20Array%20Palindromic.go)

```go
// @desc see:https://leetcode.com/problems/minimum-operations-to-make-array-palindromic/description/

func minOperations(nums []int) int {
	p := map[int]int{}

	var find func(int) int
	find = func(x int) int {
		if _, ok := p[x]; !ok {
			p[x] = x
		}
		if p[x] != x {
			p[x] = find(p[x])
		}
		return p[x]
	}

	ans, n := 0, len(nums)
	for i := 0; i < n/2; i++ {
		x, y := nums[i], nums[n-i-1]
		if x != y {
			px, py := find(x), find(y)
			if px != py {
				p[px] = py
				ans++
			}
		}
	}
	return ans
}
```

### Rust

> 源码：[4136 Minimum Operations to Make Array Palindromic.rs](./4136%20Minimum%20Operations%20to%20Make%20Array%20Palindromic.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-operations-to-make-array-palindromic/description/

use std::collections::HashMap;

impl Solution {
    pub fn min_operations(nums: Vec<i32>) -> i32 {
        let mut ids: HashMap<i32, usize> = HashMap::new();
        let mut parent: Vec<usize> = Vec::new();

        fn find(parent: &mut [usize], mut x: usize) -> usize {
            while parent[x] != x {
                parent[x] = parent[parent[x]];
                x = parent[x];
            }
            x
        }

        let mut get_id = |val: i32, parent: &mut Vec<usize>| -> usize {
            if let Some(&id) = ids.get(&val) {
                id
            } else {
                let id = parent.len();
                parent.push(id);
                ids.insert(val, id);
                id
            }
        };

        let mut ans = 0;
        let n = nums.len();
        for i in 0..n / 2 {
            let x = nums[i];
            let y = nums[n - i - 1];
            if x != y {
                let ix = get_id(x, &mut parent);
                let iy = get_id(y, &mut parent);
                let px = find(&mut parent, ix);
                let py = find(&mut parent, iy);
                if px != py {
                    parent[px] = py;
                    ans += 1;
                }
            }
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #4136](https://leetcode.cn/problems/minimum-operations-to-make-array-palindromic/description/) · [LeetCode #4136](https://leetcode.com/problems/minimum-operations-to-make-array-palindromic/description/)。
