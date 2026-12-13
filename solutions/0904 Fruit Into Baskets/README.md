# [904. 水果成篮 (Fruit Into Baskets)](https://leetcode.cn/problems/fruit-into-baskets/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`滑动窗口`
>
> [力扣中文题面](https://leetcode.cn/problems/fruit-into-baskets/description/) · [LeetCode 英文题面](https://leetcode.com/problems/fruit-into-baskets/description/) | 源码：[JavaScript](./904%20Fruit%20Into%20Baskets.js) · [Go](./904%20Fruit%20Into%20Baskets.go) · [Rust](./904%20Fruit%20Into%20Baskets.rs)

## 题目描述

<p>你正在探访一家农场，农场从左到右种植了一排果树。这些树用一个整数数组 <code>fruits</code> 表示，其中 <code>fruits[i]</code> 是第 <code>i</code> 棵树上的水果 <strong>种类</strong> 。</p>

<p>你想要尽可能多地收集水果。然而，农场的主人设定了一些严格的规矩，你必须按照要求采摘水果：</p>

<ul>
	<li>你只有 <strong>两个</strong> 篮子，并且每个篮子只能装 <strong>单一类型</strong> 的水果。每个篮子能够装的水果总量没有限制。</li>
	<li>你可以选择任意一棵树开始采摘，你必须从 <strong>每棵</strong> 树（包括开始采摘的树）上 <strong>恰好摘一个水果</strong> 。采摘的水果应当符合篮子中的水果类型。每采摘一次，你将会向右移动到下一棵树，并继续采摘。</li>
	<li>一旦你走到某棵树前，但水果不符合篮子的水果类型，那么就必须停止采摘。</li>
</ul>

<p>给你一个整数数组 <code>fruits</code> ，返回你可以收集的水果的 <strong>最大</strong> 数目。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>fruits = [<em><strong>1,2,1</strong></em>]
<strong>输出：</strong>3
<strong>解释：</strong>可以采摘全部 3 棵树。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>fruits = [0,<em><strong>1,2,2</strong></em>]
<strong>输出：</strong>3
<strong>解释：</strong>可以采摘 [1,2,2] 这三棵树。
如果从第一棵树开始采摘，则只能采摘 [0,1] 这两棵树。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>fruits = [1,<em><strong>2,3,2,2</strong></em>]
<strong>输出：</strong>4
<strong>解释：</strong>可以采摘 [2,3,2,2] 这四棵树。
如果从第一棵树开始采摘，则只能采摘 [1,2] 这两棵树。
</pre>

<p><strong>示例 4：</strong></p>

<pre>
<strong>输入：</strong>fruits = [3,3,3,<em><strong>1,2,1,1,2</strong></em>,3,3,4]
<strong>输出：</strong>5
<strong>解释：</strong>可以采摘 [1,2,1,1,2] 这五棵树。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= fruits.length &lt;= 10<sup>5</sup></code></li>
	<li><code>0 &lt;= fruits[i] &lt; fruits.length</code></li>
</ul>

## 解题思路（中文）

### 方法一：哈希表 + 滑动窗口

> **思考**
>
> 所求为至多含两种水果的最长子数组。 $n\le 10^5$，枚举左右端点再统计种类不可行。右端每纳入一种水果，种类超过 $2$ 时必须右移左端。
>
> 用计数表维护窗口内各水果个数，种类由哈希表大小给出；每当种类大于 $2$ 就弹出左端，并记录窗口长度的最大值。

我们用哈希表 $\textit{cnt}$ 维护当前窗口内的水果种类以及对应的数量，用双指针 $j$ 和 $i$ 维护窗口的左右边界。

遍历数组 $\textit{fruits}$，将当前水果 $x$ 加入窗口，即 $\textit{cnt}[x]++$，然后判断当前窗口内的水果种类是否超过了 $2$ 种，如果超过了 $2$ 种，就需要将窗口的左边界 $j$ 右移，直到窗口内的水果种类不超过 $2$ 种为止。然后更新答案，即 $\textit{ans} = \max(\textit{ans}, i - j + 1)$。

遍历结束后，即可得到最终的答案。

```
1 2 3 2 2 1 4
^   ^
j   i

1 2 3 2 2 1 4
  ^ ^
  j i

1 2 3 2 2 1 4
  ^     ^
  j     i
```

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为数组 $\textit{fruits}$ 的长度。

## Solution Explanation (English)

### Solution 1: Hash Table + Sliding Window

> **Thinking**
>
> We need the longest subarray with at most two fruit types. $n\le 10^5$, so enumerating endpoints and recounting types is too slow. After the right end absorbs a fruit, the left end must move if the window has more than two types.
>
> A counter tracks frequencies; the number of keys is the number of types. Shrink from the left while that exceeds $2$, and keep the maximum window length.

We use a hash table $\textit{cnt}$ to maintain the types and corresponding quantities of fruits in the current window, and use two pointers $j$ and $i$ to maintain the left and right boundaries of the window.

We traverse the $\textit{fruits}$ array, add the current fruit $x$ to the window, i.e., $\textit{cnt}[x]++$, then judge whether the types of fruits in the current window exceed $2$. If it exceeds $2$, we need to move the left boundary $j$ of the window to the right until the types of fruits in the window do not exceed $2$. Then we update the answer, i.e., $\textit{ans} = \max(\textit{ans}, i - j + 1)$.

After the traversal ends, we can get the final answer.

```
1 2 3 2 2 1 4
^   ^
j   i

1 2 3 2 2 1 4
  ^ ^
  j i

1 2 3 2 2 1 4
  ^     ^
  j     i
```

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the $\textit{fruits}$ array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入果树数组 fruits，设计数表 cnt 与左边界 j = 0"]) --> A["右指针 i 扩展，将 fruits[i] 频次加 1"]
    A --> B{"哈希表种类数 cnt.size 大于 2?"}
    B -->|"是"| C["减少 fruits[j] 频次，归零则删键并 j++"]
    C --> B
    B -->|"否"| D["更新最大采摘数 ans = max(ans, i - j + 1)"]
    D --> Z(["遍历结束，返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[904 Fruit Into Baskets.js](./904%20Fruit%20Into%20Baskets.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/fruit-into-baskets/description/
 */

/**
 * @param {number[]} fruits
 * @return {number}
 */
function totalFruit(fruits) {
    const n = fruits.length;
    const cnt = new Map();
    let ans = 0;
    for(let i = 0, j = 0; i < n; ++i){
        cnt.set(fruits[i], (cnt.get(fruits[i]) || 0) + 1);
        for(; cnt.size > 2; ++j){
            cnt.set(fruits[j], cnt.get(fruits[j]) - 1);
            if (!cnt.get(fruits[j])) {
                cnt.delete(fruits[j]);
            }
        }
        ans = Math.max(ans, i - j + 1);
    }
    return ans;
}
```

### Go

> 源码：[904 Fruit Into Baskets.go](./904%20Fruit%20Into%20Baskets.go)

```go
// @desc see:https://leetcode.com/problems/fruit-into-baskets/description/

func totalFruit(fruits []int) int {
	cnt := map[int]int{}
	ans, j := 0, 0
	for i, x := range fruits {
		cnt[x]++
		for ; len(cnt) > 2; j++ {
			y := fruits[j]
			cnt[y]--
			if cnt[y] == 0 {
				delete(cnt, y)
			}
		}
		ans = max(ans, i-j+1)
	}
	return ans
}
```

### Rust

> 源码：[904 Fruit Into Baskets.rs](./904%20Fruit%20Into%20Baskets.rs)

```rust
// @desc see:https://leetcode.com/problems/fruit-into-baskets/description/

use std::collections::HashMap;

impl Solution {
    pub fn total_fruit(fruits: Vec<i32>) -> i32 {
        let mut cnt = HashMap::new();
        let mut ans = 0;
        let mut j = 0;

        for (i, &x) in fruits.iter().enumerate() {
            *cnt.entry(x).or_insert(0) += 1;

            while cnt.len() > 2 {
                let y = fruits[j];
                j += 1;
                *cnt.get_mut(&y).unwrap() -= 1;
                if cnt[&y] == 0 {
                    cnt.remove(&y);
                }
            }

            ans = ans.max(i - j + 1);
        }

        ans as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #904](https://leetcode.cn/problems/fruit-into-baskets/description/) · [LeetCode #904](https://leetcode.com/problems/fruit-into-baskets/description/)。
