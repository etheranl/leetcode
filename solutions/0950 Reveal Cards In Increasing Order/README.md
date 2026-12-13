# [950. 按递增顺序显示卡牌 (Reveal Cards In Increasing Order)](https://leetcode.cn/problems/reveal-cards-in-increasing-order/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`队列`、`数组`、`排序`、`模拟`
>
> [力扣中文题面](https://leetcode.cn/problems/reveal-cards-in-increasing-order/description/) · [LeetCode 英文题面](https://leetcode.com/problems/reveal-cards-in-increasing-order/description/) | 源码：[JavaScript](./950%20Reveal%20Cards%20In%20Increasing%20Order.js) · [Go](./950%20Reveal%20Cards%20In%20Increasing%20Order.go) · [Rust](./950%20Reveal%20Cards%20In%20Increasing%20Order.rs)

## 题目描述

<p>牌组中的每张卡牌都对应有一个唯一的整数。你可以按你想要的顺序对这套卡片进行排序。</p>

<p>最初，这些卡牌在牌组里是正面朝下的（即，未显示状态）。</p>

<p>现在，重复执行以下步骤，直到显示所有卡牌为止：</p>

<ol>
	<li>从牌组顶部抽一张牌，显示它，然后将其从牌组中移出。</li>
	<li>如果牌组中仍有牌，则将下一张处于牌组顶部的牌放在牌组的底部。</li>
	<li>如果仍有未显示的牌，那么返回步骤 1。否则，停止行动。</li>
</ol>

<p>返回能以<strong>递增顺序</strong>显示卡牌的牌组顺序。</p>

<p>答案中的第一张牌被认为处于牌堆顶部。</p>

<p>&nbsp;</p>

<p><strong>示例：</strong></p>

<pre><strong>输入：</strong>[17,13,11,2,3,5,7]
<strong>输出：</strong>[2,13,3,11,5,17,7]
<strong>解释：
</strong>我们得到的牌组顺序为 [17,13,11,2,3,5,7]（这个顺序不重要），然后将其重新排序。
重新排序后，牌组以 [2,13,3,11,5,17,7] 开始，其中 2 位于牌组的顶部。
我们显示 2，然后将 13 移到底部。牌组现在是 [3,11,5,17,7,13]。
我们显示 3，并将 11 移到底部。牌组现在是 [5,17,7,13,11]。
我们显示 5，然后将 17 移到底部。牌组现在是 [7,13,11,17]。
我们显示 7，并将 13 移到底部。牌组现在是 [11,17,13]。
我们显示 11，然后将 17 移到底部。牌组现在是 [13,17]。
我们展示 13，然后将 17 移到底部。牌组现在是 [17]。
我们显示 17。
由于所有卡片都是按递增顺序排列显示的，所以答案是正确的。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ol>
	<li><code>1 &lt;= A.length &lt;= 1000</code></li>
	<li><code>1 &lt;= A[i] &lt;= 10^6</code></li>
	<li>对于所有的&nbsp;<code>i != j</code>，<code>A[i] != A[j]</code></li>
</ol>

## 解题思路（中文）

### 方法一：队列模拟

> **思考**
>
> 揭示过程是“取出队首、把新队首放到队尾”。正向模拟需要知道初始排列，而目标是递增揭示。把过程反过来：对已排序的牌从大到小，先把当前队尾转到队首（若队列非空），再把该牌插入队首，即得到初始牌序。

根据题目描述，我们知道，数组 `deck` 逆序排列后的序列就是最终的结果。我们可以从最终结果入手，逆向推导出卡片顺序。

遍历逆序排列后的数组 `deck`，先判断队列是否为空，若不为空，则将队尾元素移动到队首，然后将当前元素入队（题目中的逆过程）。若为空，则直接将当前元素入队。

最后，将队列中的元素依次出队，即可得到最终的结果。

时间复杂度 $O(n \log n)$，空间复杂度 $O(n)$。其中 $n$ 为数组 $\textit{deck}$ 的长度。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Revealing takes the front card and moves the new front to the back. Simulating forward needs the unknown start order, while the reveal should be increasing. Invert the process: from large to small, rotate the current back to the front (if the queue is nonempty) and insert the card at the front. The queue is the initial deck.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入卡牌数组 deck"]) --> A["将 deck 从大到小降序排序"]
    A --> B["初始化空双端队列 q, 逐张遍历卡牌 card"]
    B --> C{"队列 q 非空?"}
    C -->|"是"| D["将队尾元素弹出并插回队首"]
    C -->|"否"| E["跳过旋转"]
    D --> F["将当前 card 插入队首"]
    E --> F
    F --> Z(["遍历结束返回队列序列"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[950 Reveal Cards In Increasing Order.js](./950%20Reveal%20Cards%20In%20Increasing%20Order.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/reveal-cards-in-increasing-order/description/
 */

/**
 * @param {number[]} deck
 * @return {number[]}
 */
var deckRevealedIncreasing = function(deck) {
  deck.sort((a, b) => b - a);
  const result = [];

  for (const card of deck) {
    if (result.length) {
      result.unshift(result.pop());
    }
    result.unshift(card);
  }

  return result;
};
```

### Go

> 源码：[950 Reveal Cards In Increasing Order.go](./950%20Reveal%20Cards%20In%20Increasing%20Order.go)

```go
// @desc see:https://leetcode.com/problems/reveal-cards-in-increasing-order/description/

func deckRevealedIncreasing(deck []int) []int {
	sort.Sort(sort.Reverse(sort.IntSlice(deck)))
	q := []int{}
	for _, v := range deck {
		if len(q) > 0 {
			q = append([]int{q[len(q)-1]}, q[:len(q)-1]...)
		}
		q = append([]int{v}, q...)
	}
	return q
}
```

### Rust

> 源码：[950 Reveal Cards In Increasing Order.rs](./950%20Reveal%20Cards%20In%20Increasing%20Order.rs)

```rust
// @desc see:https://leetcode.com/problems/reveal-cards-in-increasing-order/description/

impl Solution {
    fn helper_1(range: &mut [i32], step: usize, length: usize, iter: &mut impl Iterator<Item = i32>) {
        let next_step = step * 2;

        for (target, source) in range.iter_mut().step_by(next_step).zip(iter.by_ref()) {
            *target = source;
        }

        if let Some(rest) = range.get_mut(step..) {
            let next_length = length / 2;

            if next_length != 0 {
                if length.is_multiple_of(2) {
                    Self::helper_1(rest, next_step, next_length, iter);
                } else {
                    Self::helper_2(rest, next_step, next_length, iter);
                }
            }
        }
    }

    fn helper_2(range: &mut [i32], step: usize, length: usize, iter: &mut impl Iterator<Item = i32>) {
        let next_step = step * 2;

        if let Some(range) = range.get_mut(step..) {
            for (target, source) in range.iter_mut().step_by(next_step).zip(iter.by_ref()) {
                *target = source;
            }
        }

        let next_length = length.div_ceil(2);

        if length.is_multiple_of(2) {
            Self::helper_2(range, next_step, next_length, iter);
        } else {
            Self::helper_1(range, next_step, next_length, iter);
        }
    }

    pub fn deck_revealed_increasing(deck: Vec<i32>) -> Vec<i32> {
        let mut deck = deck;

        deck.sort_unstable();

        let n = deck.len();
        let mut result = vec![0; n];

        Self::helper_1(&mut result, 1, n, &mut deck.into_iter());

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #950](https://leetcode.cn/problems/reveal-cards-in-increasing-order/description/) · [LeetCode #950](https://leetcode.com/problems/reveal-cards-in-increasing-order/description/)。
