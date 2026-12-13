# [2171. 拿出最少数目的魔法豆 (Removing Minimum Number of Magic Beans)](https://leetcode.cn/problems/removing-minimum-number-of-magic-beans/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`枚举`、`前缀和`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/removing-minimum-number-of-magic-beans/description/) · [LeetCode 英文题面](https://leetcode.com/problems/removing-minimum-number-of-magic-beans/description/) | 源码：[JavaScript](./2171%20Removing%20Minimum%20Number%20of%20Magic%20Beans.js) · [Go](./2171%20Removing%20Minimum%20Number%20of%20Magic%20Beans.go) · [Rust](./2171%20Removing%20Minimum%20Number%20of%20Magic%20Beans.rs)

## 题目描述

<p>给定一个 <strong>正整数&nbsp;</strong>数组&nbsp;<code>beans</code>&nbsp;，其中每个整数表示一个袋子里装的魔法豆的数目。</p>

<p>请你从每个袋子中&nbsp;<strong>拿出</strong>&nbsp;一些豆子（也可以<strong>&nbsp;不拿出</strong>），使得剩下的 <strong>非空</strong> 袋子中（即 <strong>至少还有一颗</strong>&nbsp;魔法豆的袋子）魔法豆的数目&nbsp;<strong>相等</strong>。一旦把魔法豆从袋子中取出，你不能再将它放到任何袋子中。</p>

<p>请返回你需要拿出魔法豆的 <strong>最少数目</strong>。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<b>输入：</b>beans = [4,1,6,5]
<b>输出：</b>4
<b>解释：</b>
- 我们从有 1 个魔法豆的袋子中拿出 1 颗魔法豆。
  剩下袋子中魔法豆的数目为：[4,<u><strong>0</strong></u>,6,5]
- 然后我们从有 6 个魔法豆的袋子中拿出 2 个魔法豆。
  剩下袋子中魔法豆的数目为：[4,0,<u><strong>4</strong></u>,5]
- 然后我们从有 5 个魔法豆的袋子中拿出 1 个魔法豆。
  剩下袋子中魔法豆的数目为：[4,0,4,<u><strong>4</strong></u>]
总共拿出了 1 + 2 + 1 = 4 个魔法豆，剩下非空袋子中魔法豆的数目相等。
没有比取出 4 个魔法豆更少的方案。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<b>输入：</b>beans = [2,10,3,2]
<b>输出：</b>7
<strong>解释：</strong>
- 我们从有 2 个魔法豆的其中一个袋子中拿出 2 个魔法豆。
  剩下袋子中魔法豆的数目为：[<u><strong>0</strong></u>,10,3,2]
- 然后我们从另一个有 2 个魔法豆的袋子中拿出 2 个魔法豆。
  剩下袋子中魔法豆的数目为：[0,10,3,<u><strong>0</strong></u>]
- 然后我们从有 3 个魔法豆的袋子中拿出 3 个魔法豆。
  剩下袋子中魔法豆的数目为：[0,10,<u><strong>0</strong></u>,0]
总共拿出了 2 + 2 + 3 = 7 个魔法豆，剩下非空袋子中魔法豆的数目相等。
没有比取出 7 个魔法豆更少的方案。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= beans.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= beans[i] &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：排序 + 枚举

> **思考**
>
> 每个非空袋最终豆子数必须相同，可把某袋倒空或减少。等价于选定最终值 $x$，把小于 $x$ 的袋清空、把大于 $x$ 的袋减到 $x$。 $x$ 只可能取某个原袋的豆子数，否则还可增大 $x$ 而不增加清空代价。
>
> 排序后枚举 $\textit{beans}[i]$ 作为 $x$，留下 $(n-i)\,x$ 颗，拿出 $s-(n-i)x$ 颗。
>
> 取该值的最小值。

我们可以将所有袋子中的魔法豆按照从小到大的顺序排列，然后枚举每个袋子的魔法豆数目 $\textit{beans}[i]$ 作为最终袋子中魔法豆数目，那么一共剩余的魔法豆数目为 $\textit{beans}[i] \times (n - i)$，因此需要拿出的魔法豆数目为 $s - \textit{beans}[i] \times (n - i)$，其中 $s$ 为所有袋子中魔法豆的总数。我们求出所有方案中需要拿出的魔法豆数目的最小值即可。

时间复杂度 $O(n \log n)$，空间复杂度 $O(\log n)$。其中 $n$ 为袋子的数目。

## Solution Explanation (English)

### Solution 1: Sorting + Enumeration

> **Thinking**
>
> Nonempty bags must share one final count $x$; we may empty a bag or reduce it. Bags below $x$ are emptied and bags above $x$ drop to $x$. An optimal $x$ equals some original count, otherwise $x$ could increase without extra empties.
>
> Sort and try $\textit{beans}[i]$ as $x$, leaving $(n-i)x$ beans and removing $s-(n-i)x$.
>
> The answer is the minimum of those removals.

We can sort all the beans in the bags in ascending order, and then enumerate the number of beans $\textit{beans}[i]$ in each bag as the final number of beans in the bag. The total remaining number of beans is $\textit{beans}[i] \times (n - i)$, so the number of beans that need to be taken out is $s - \textit{beans}[i] \times (n - i)$, where $s$ is the total number of beans in all bags. We need to find the minimum number of beans that need to be taken out among all schemes.

The time complexity is $O(n \log n)$, and the space complexity is $O(\log n)$, where $n$ is the number of bags.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 beans"]) --> A["升序排序 beans 并求总和 s"]
    A --> B["初始化答案 ans = s，下标 i = 0"]
    B --> C{"i 小于 n?"}
    C -->|"是"| D["ans = min(ans, s - beans[i] × (n - i))"]
    D --> E["i = i + 1"]
    E --> C
    C -->|"否"| Z(["返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2171 Removing Minimum Number of Magic Beans.js](./2171%20Removing%20Minimum%20Number%20of%20Magic%20Beans.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/removing-minimum-number-of-magic-beans/description/
 */

/**
 * @param {number[]} beans
 * @return {number}
 */
function minimumRemoval(beans) {
    beans.sort((a, b)=>a - b);
    const s = beans.reduce((a, b)=>a + b, 0);
    const n = beans.length;
    let ans = s;
    for(let i = 0; i < n; ++i){
        ans = Math.min(ans, s - beans[i] * (n - i));
    }
    return ans;
}
```

### Go

> 源码：[2171 Removing Minimum Number of Magic Beans.go](./2171%20Removing%20Minimum%20Number%20of%20Magic%20Beans.go)

```go
// @desc see:https://leetcode.com/problems/removing-minimum-number-of-magic-beans/description/

func minimumRemoval(beans []int) int64 {
	sort.Ints(beans)
	s := 0
	for _, x := range beans {
		s += x
	}
	ans := s
	n := len(beans)
	for i, x := range beans {
		ans = min(ans, s-x*(n-i))
	}
	return int64(ans)
}
```

### Rust

> 源码：[2171 Removing Minimum Number of Magic Beans.rs](./2171%20Removing%20Minimum%20Number%20of%20Magic%20Beans.rs)

```rust
// @desc see:https://leetcode.com/problems/removing-minimum-number-of-magic-beans/description/

impl Solution {
    pub fn minimum_removal(beans: Vec<i32>) -> i64 {
        let mut beans = beans.into_iter().map(i32::cast_unsigned).collect::<Vec<_>>();

        beans.sort_unstable();

        let mut left_sum = 0;
        let mut right_length = beans.len() as u64;
        let mut right_sum = beans.iter().fold(0_u64, |sum, &x| sum + u64::from(x));

        beans.into_iter().fold(u64::MAX, |mut result, value| {
            let value = u64::from(value);

            result = result.min(left_sum + (right_sum - value * right_length));

            left_sum += value;
            right_length -= 1;
            right_sum -= value;

            result
        }) as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2171](https://leetcode.cn/problems/removing-minimum-number-of-magic-beans/description/) · [LeetCode #2171](https://leetcode.com/problems/removing-minimum-number-of-magic-beans/description/)。
