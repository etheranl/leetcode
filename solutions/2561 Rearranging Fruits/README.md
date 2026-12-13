# [2561. 重排水果 (Rearranging Fruits)](https://leetcode.cn/problems/rearranging-fruits/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`贪心`、`排序`、`数组`、`哈希表`
>
> [力扣中文题面](https://leetcode.cn/problems/rearranging-fruits/description/) · [LeetCode 英文题面](https://leetcode.com/problems/rearranging-fruits/description/) | 源码：[JavaScript](./2561%20Rearranging%20Fruits.js) · [Go](./2561%20Rearranging%20Fruits.go) · [Rust](./2561%20Rearranging%20Fruits.rs)

## 题目描述

<p>你有两个果篮，每个果篮中有 <code>n</code> 个水果。给你两个下标从 <strong>0</strong> 开始的整数数组 <code>basket1</code> 和 <code>basket2</code> ，用以表示两个果篮中每个水果的交换成本。你想要让两个果篮相等。为此，可以根据需要多次执行下述操作：</p>

<ul>
	<li>选中两个下标 <code>i</code> 和 <code>j</code> ，并交换 <code>basket1</code> 中的第 <code>i</code> 个水果和 <code>basket2</code> 中的第 <code>j</code> 个水果。</li>
	<li>交换的成本是 <code>min(basket1<sub>i</sub>,basket2<sub>j</sub>)</code> 。</li>
</ul>

<p>根据果篮中水果的成本进行排序，如果排序后结果完全相同，则认为两个果篮相等。</p>

<p>返回使两个果篮相等的最小交换成本，如果无法使两个果篮相等，则返回<em> </em><code>-1</code><em> </em>。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>basket1 = [4,2,2,2], basket2 = [1,4,1,2]
<strong>输出：</strong>1
<strong>解释：</strong>交换 basket1 中下标为 1 的水果和 basket2 中下标为 0 的水果，交换的成本为 1 。此时，basket1 = [4,1,2,2] 且 basket2 = [2,4,1,2] 。重排两个数组，发现二者相等。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>basket1 = [2,3,4,1], basket2 = [3,2,5,1]
<strong>输出：</strong>-1
<strong>解释：</strong>可以证明无法使两个果篮相等。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>basket1.length == basket2.length</code></li>
	<li><code>1 &lt;= basket1.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= basket1<sub>i</sub>,basket2<sub>i</sub> &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：贪心 + 构造

> **思考**
>
> 交换两篮中的水果使两边多重集相同，一次代价为二者较小值。先对每个取值做差：一侧多出的必须与另一侧多出的对换。差为奇数则无解。
>
> 需要换出的水果按值排序后，较小的一半应与较大的一半配对。直接交换代价是较小者本身；也可借全局最小水果 $mi$ 中转两次，代价 $2mi$。对较小一半取 $\min(x,2mi)$ 之和。

我们可以先将两个数组中共有的元素去掉，对于剩下的每个数字，其出现的次数必须为偶数，否则无法构造出相同的数组。不妨记去除共有元素后，两数组分别为 $a$ 和 $b$。

接下来，我们考虑如何进行交换。

如果我们要交换 $a$ 中最小的数，那么我们要在 $b$ 中找到最大的数，与其进行交换；同理，如果我们要交换 $b$ 中最小的数，那么我们要在 $a$ 中找到最大的数，与其进行交换。可以通过排序来实现。

不过，还有另一种交换的方案，我们可以借助一个最小的数 $mi$ 作为过渡元素，将 $a$ 中的数先与 $mi$ 进行交换，再将 $mi$ 与 $b$ 中的数进行交换。这样，交换的成本为 $2 \times mi$。

在代码实现上，我们可以直接将数组 $a$ 和 $b$ 合并成数组 $\textit{nums}$，然后对数组 $\textit{nums}$ 进行排序。接下来枚举前一半的数，计算每次的最小成本，累加到答案中即可。

时间复杂度 $O(n \log n)$，空间复杂度 $O(n)$。其中 $n$ 为数组长度。

## Solution Explanation (English)

### Solution 1: Greedy + Construction

> **Thinking**
>
> Swap fruits between two baskets until the multisets match; a swap costs the smaller value. Frequency differences tell what must move; an odd difference is impossible.
>
> Values that must leave, sorted, pair the cheaper half with the expensive half. A direct swap costs the smaller fruit; routing through the global minimum $mi$ costs $2mi$. Sum $\min(x,2mi)$ over the cheaper half.

First, we can remove the common elements from both arrays. For the remaining numbers, the occurrence of each number must be even, otherwise, it is impossible to construct identical arrays. Let's denote the arrays after removing common elements as $a$ and $b$.

Next, we consider how to perform the swaps.

If we want to swap the smallest number in $a$, we need to find the largest number in $b$ to swap with it; similarly, if we want to swap the smallest number in $b$, we need to find the largest number in $a$ to swap with it. This can be achieved by sorting.

However, there is another swapping scheme. We can use a smallest number $mi$ as a transition element, first swap the number in $a$ with $mi$, and then swap $mi$ with the number in $b$. In this way, the cost of swapping is $2 \times mi$.

In the code implementation, we can directly merge arrays $a$ and $b$ into an array $\textit{nums}$, and then sort the array $\textit{nums}$. Next, we enumerate the first half of the numbers, calculate the minimum cost each time, and add it to the answer.

The time complexity is $O(n \log n)$, and the space complexity is $O(n)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入两果篮数组 basket1 与 basket2"]) --> A["用哈希表统计两篮各果价频次差值"]
    A --> B{"存在频次差为奇数的水果?"}
    B -->|"是"| Z1(["无法使两篮相等，返回 -1"])
    B -->|"否"| C["收集半数待交换水果入列表并求全局最小价 mi"]
    C --> D["对待交换水果列表升序排序"]
    D --> E["遍历前半部分元素 x，累加 min(x, 2 × mi)"]
    E --> Z2(["返回重排水果最小总代价"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2561 Rearranging Fruits.js](./2561%20Rearranging%20Fruits.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/rearranging-fruits/description/
 */

/**
 * @param {number[]} basket1
 * @param {number[]} basket2
 * @return {number}
 */
function minCost(basket1, basket2) {
    const n = basket1.length;
    const cnt = new Map();
    for(let i = 0; i < n; i++){
        cnt.set(basket1[i], (cnt.get(basket1[i]) || 0) + 1);
        cnt.set(basket2[i], (cnt.get(basket2[i]) || 0) - 1);
    }
    let mi = Number.MAX_SAFE_INTEGER;
    const nums = [];
    for (const [x, v] of cnt.entries()){
        if (v % 2 !== 0) {
            return -1;
        }
        for(let i = 0; i < Math.abs(v) / 2; i++){
            nums.push(x);
        }
        mi = Math.min(mi, x);
    }
    nums.sort((a, b)=>a - b);
    const m = nums.length;
    let ans = 0;
    for(let i = 0; i < m / 2; i++){
        ans += Math.min(nums[i], mi * 2);
    }
    return ans;
}
```

### Go

> 源码：[2561 Rearranging Fruits.go](./2561%20Rearranging%20Fruits.go)

```go
// @desc see:https://leetcode.com/problems/rearranging-fruits/description/

func minCost(basket1 []int, basket2 []int) (ans int64) {
	cnt := map[int]int{}
	for i, a := range basket1 {
		cnt[a]++
		cnt[basket2[i]]--
	}
	mi := 1 << 30
	nums := []int{}
	for x, v := range cnt {
		if v%2 != 0 {
			return -1
		}
		for i := abs(v) / 2; i > 0; i-- {
			nums = append(nums, x)
		}
		mi = min(mi, x)
	}
	sort.Ints(nums)
	m := len(nums)
	for i := 0; i < m/2; i++ {
		ans += int64(min(nums[i], mi*2))
	}
	return
}

func abs(x int) int {
	if x < 0 {
		return -x
	}
	return x
}
```

### Rust

> 源码：[2561 Rearranging Fruits.rs](./2561%20Rearranging%20Fruits.rs)

```rust
// @desc see:https://leetcode.com/problems/rearranging-fruits/description/

use std::collections::HashMap;

impl Solution {
    pub fn min_cost(basket1: Vec<i32>, basket2: Vec<i32>) -> i64 {
        let n = basket1.len();
        let mut cnt: HashMap<i32, i32> = HashMap::new();

        for i in 0..n {
            *cnt.entry(basket1[i]).or_insert(0) += 1;
            *cnt.entry(basket2[i]).or_insert(0) -= 1;
        }

        let mut mi = i32::MAX;
        let mut nums = Vec::new();

        for (x, v) in cnt {
            if v % 2 != 0 {
                return -1;
            }
            for _ in 0..(v.abs() / 2) {
                nums.push(x);
            }
            mi = mi.min(x);
        }

        nums.sort();

        let m = nums.len();
        let mut ans = 0;

        for i in 0..(m / 2) {
            ans += nums[i].min(mi * 2) as i64;
        }

        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2561](https://leetcode.cn/problems/rearranging-fruits/description/) · [LeetCode #2561](https://leetcode.com/problems/rearranging-fruits/description/)。
