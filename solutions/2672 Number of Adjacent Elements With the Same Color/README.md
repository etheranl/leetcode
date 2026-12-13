# [2672. 有相同颜色的相邻元素数目 (Number of Adjacent Elements With the Same Color)](https://leetcode.cn/problems/number-of-adjacent-elements-with-the-same-color/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`
>
> [力扣中文题面](https://leetcode.cn/problems/number-of-adjacent-elements-with-the-same-color/description/) · [LeetCode 英文题面](https://leetcode.com/problems/number-of-adjacent-elements-with-the-same-color/description/) | 源码：[JavaScript](./2672%20Number%20of%20Adjacent%20Elements%20With%20the%20Same%20Color.js) · [Go](./2672%20Number%20of%20Adjacent%20Elements%20With%20the%20Same%20Color.go) · [Rust](./2672%20Number%20of%20Adjacent%20Elements%20With%20the%20Same%20Color.rs)

## 题目描述

<p>给定一个整数&nbsp;<code>n</code>&nbsp;表示一个长度为&nbsp;<code>n</code> 的数组&nbsp; <code>colors</code>，初始所有元素均为 0 ，表示是 <strong>未染色 </strong>的。同时给定一个二维整数数组&nbsp;<code>queries</code>，其中&nbsp;<code>queries[i] = [index<sub>i</sub>, color<sub>i</sub>]</code>。对于第&nbsp;<code>i</code> 个&nbsp;<strong>查询</strong>：</p>

<ul>
	<li>将&nbsp;<code>colors[index<sub>i</sub>]</code>&nbsp;染色为 <code>color<sub>i</sub></code>。</li>
	<li>统计&nbsp;<code>colors</code>&nbsp;中颜色相同的相邻对的数量（无论 <code>color<sub>i</sub></code>）。</li>
</ul>

<p>请你返回一个长度与 <code>queries</code>&nbsp;相等的数组<em>&nbsp;</em><code>answer</code><em>&nbsp;</em>，其中<em>&nbsp;</em><code>answer[i]</code>是前 <code>i</code>&nbsp;个操作的答案。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>n = 4, queries = [[0,2],[1,2],[3,1],[1,1],[2,1]]</span></p>

<p><span class="example-io"><b>输出：</b>[0,1,1,0,2]</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>一开始 colors = [0,0,0,0]，其中 0 表示数组中未染色的元素。</li>
	<li>在第 1 次查询后&nbsp;colors = [2,0,0,0]。颜色相同的相邻对的数量是 0。</li>
	<li>在第 2&nbsp;次查询后 colors = [2,2,0,0]。颜色相同的相邻对的数量是 1。</li>
	<li>在第 3&nbsp;次查询后 colors = [2,2,0,1]。颜色相同的相邻对的数量是 1。</li>
	<li>在第 4&nbsp;次查询后 colors = [2,1,0,1]。颜色相同的相邻对的数量是 0。</li>
	<li>在第 5&nbsp;次查询后 colors = [2,1,1,1]。颜色相同的相邻对的数量是 2。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>n = 1, queries = [[0,100000]]</span></p>

<p><span class="example-io"><b>输出：</b>[0]</span></p>

<p><strong>解释：</strong></p>

<p>在第一次查询后&nbsp;colors = [100000]。颜色相同的相邻对的数量是 0。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= queries.length &lt;= 10<sup>5</sup></code></li>
	<li><code>queries[i].length&nbsp;== 2</code></li>
	<li><code>0 &lt;= index<sub>i</sub>&nbsp;&lt;= n - 1</code></li>
	<li><code>1 &lt;=&nbsp; color<sub>i</sub>&nbsp;&lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 每次只改一个位置的颜色，要报告当前相邻同色对数。若每次重扫整列， $n,q \le 10^5$ 平方。一对相邻关系只受该点及其左右影响。
>
> 改色前先撤掉与左右已形成的同色对，写入新色后再按新值补上。未着色（ $0$）不计入。维护全局计数 $x$。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Each query recolors one index and must report the number of equal adjacent pairs. Rescanning the array is $O(nq)$ for $n,q \le 10^5$. Only the neighbors of the edited index change.
>
> Subtract existing equal pairs with the old color, write the new color, then add pairs that the new color forms. Zeros are uncolored and do not count. A global $x$ stores the total.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 n 与 queries"]) --> A["初始化全 0 数组 nums 与计数 x = 0"]
    A --> B["遍历查询 [i, c]"]
    B --> C["若 nums[i] 非 0，减去其与左右原有同色对"]
    C --> D["赋值 nums[i] = c，补加与左右新同色对"]
    D --> E["将当前计数 x 追加至结果 ans"]
    E --> Z(["遍历完成后返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2672 Number of Adjacent Elements With the Same Color.js](./2672%20Number%20of%20Adjacent%20Elements%20With%20the%20Same%20Color.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/number-of-adjacent-elements-with-the-same-color/description/
 */

/**
 * @param {number} n
 * @param {number[][]} queries
 * @return {number[]}
 */
function colorTheArray(n, queries) {
    const nums = new Array(n).fill(0);
    const ans = [];
    let x = 0;
    for (const [i, c] of queries){
        if (i > 0 && nums[i] > 0 && nums[i - 1] == nums[i]) {
            --x;
        }
        if (i < n - 1 && nums[i] > 0 && nums[i + 1] == nums[i]) {
            --x;
        }
        if (i > 0 && nums[i - 1] == c) {
            ++x;
        }
        if (i < n - 1 && nums[i + 1] == c) {
            ++x;
        }
        ans.push(x);
        nums[i] = c;
    }
    return ans;
}
```

### Go

> 源码：[2672 Number of Adjacent Elements With the Same Color.go](./2672%20Number%20of%20Adjacent%20Elements%20With%20the%20Same%20Color.go)

```go
// @desc see:https://leetcode.com/problems/number-of-adjacent-elements-with-the-same-color/description/

func colorTheArray(n int, queries [][]int) (ans []int) {
	nums := make([]int, n)
	x := 0
	for _, q := range queries {
		i, c := q[0], q[1]
		if i > 0 && nums[i] > 0 && nums[i-1] == nums[i] {
			x--
		}
		if i < n-1 && nums[i] > 0 && nums[i+1] == nums[i] {
			x--
		}
		if i > 0 && nums[i-1] == c {
			x++
		}
		if i < n-1 && nums[i+1] == c {
			x++
		}
		ans = append(ans, x)
		nums[i] = c
	}
	return
}
```

### Rust

> 源码：[2672 Number of Adjacent Elements With the Same Color.rs](./2672%20Number%20of%20Adjacent%20Elements%20With%20the%20Same%20Color.rs)

```rust
// @desc see:https://leetcode.com/problems/number-of-adjacent-elements-with-the-same-color/description/

impl Solution {
    pub fn color_the_array(n: i32, queries: Vec<Vec<i32>>) -> Vec<i32> {
        let mut map = vec![0; n.cast_unsigned() as usize].into_boxed_slice();
        let mut same_pairs = 0;

        queries
            .into_iter()
            .map(|query| {
                let [index, color] = query.try_into().ok().unwrap();
                let index = index.cast_unsigned() as usize;
                let left = map.get(index.wrapping_sub(1)).copied().unwrap_or(0);
                let right = map.get(index + 1).copied().unwrap_or(0);
                let middle = &mut map[index];

                if *middle != 0 {
                    same_pairs -= i32::from(*middle == left);
                    same_pairs -= i32::from(*middle == right);
                }

                *middle = color;
                same_pairs += i32::from(*middle == left);
                same_pairs += i32::from(*middle == right);

                same_pairs
            })
            .collect()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2672](https://leetcode.cn/problems/number-of-adjacent-elements-with-the-same-color/description/) · [LeetCode #2672](https://leetcode.com/problems/number-of-adjacent-elements-with-the-same-color/description/)。
