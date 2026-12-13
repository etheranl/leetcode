# [1196. 最多可以买到的苹果数量 (How Many Apples Can You Put into the Basket) 🔒](https://leetcode.cn/problems/how-many-apples-can-you-put-into-the-basket/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/how-many-apples-can-you-put-into-the-basket/description/) · [LeetCode 英文题面](https://leetcode.com/problems/how-many-apples-can-you-put-into-the-basket/description/) | 源码：[JavaScript](./1196%20How%20Many%20Apples%20Can%20You%20Put%20into%20the%20Basket.js) · [Go](./1196%20How%20Many%20Apples%20Can%20You%20Put%20into%20the%20Basket.go) · [Rust](./1196%20How%20Many%20Apples%20Can%20You%20Put%20into%20the%20Basket.rs)

## 题目描述

<p>你有一些苹果和一个可以承载 <code>5000</code> 单位重量的篮子。</p>

<p>给定一个整数数组 <code>weight</code> ，其中 <code>weight[i]</code> 是第 <code>i</code> 个苹果的重量，返回 <em>你可以放入篮子的最大苹果数量</em> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>weight = [100,200,150,1000]
<strong>输出：</strong>4
<strong>解释：</strong>所有 4 个苹果都可以装进去，因为它们的重量之和为 1450。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>weight = [900,950,800,1000,700,800]
<strong>输出：</strong>5
<strong>解释：</strong>6 个苹果的总重量超过了 5000，所以我们只能从中任选 5 个。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= weight.length &lt;= 10<sup>3</sup></code></li>
	<li><code>1 &lt;= weight[i] &lt;= 10<sup>3</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：贪心

> **思考**
>
> 篮重上限 $5000$，个数最多则应优先装更轻的苹果。排序后从小到大累加，一旦超过上限返回已装个数；全部能装下则返回 $n$。

要使得苹果数量最多，那么就要使得苹果的重量尽可能的小，因此我们可以对苹果的重量进行排序，然后从小到大依次放入篮子中，直到篮子的重量超过 $5000$ 为止，返回此时放入篮子的苹果数量。

如果所有的苹果都能放入篮子中，那么就返回苹果的数量。

时间复杂度 $O(n \log n)$，空间复杂度 $O(\log n)$。其中 $n$ 是苹果的数量。

## Solution Explanation (English)

### Solution 1: Greedy Algorithm

> **Thinking**
>
> The basket holds weight $5000$, so the maximum count uses the lightest apples first. Sort, add from small to large, and return the count when the sum exceeds the cap, or $n$ if everything fits.

To maximize the number of apples, we should try to minimize the weight of the apples. Therefore, we can sort the weights of the apples, and then put them into the basket in ascending order until the weight of the basket exceeds $5000$. We then return the number of apples in the basket at this point.

If all the apples can be put into the basket, then we return the total number of apples.

The time complexity is $O(n \log n)$, and the space complexity is $O(\log n)$, where $n$ is the number of apples.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入苹果重量数组 weight"]) --> A["将 weight 按升序排序"]
    A --> B["依次累加当前最轻苹果重量 s"]
    B --> C{"总重 s 大于 5000?"}
    C -->|"是"| D(["返回当前已装入个数 i"])
    C -->|"否"| E{"仍有剩余苹果?"}
    E -->|"是"| B
    E -->|"否"| Z(["返回全部数量 n"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1196 How Many Apples Can You Put into the Basket.js](./1196%20How%20Many%20Apples%20Can%20You%20Put%20into%20the%20Basket.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/how-many-apples-can-you-put-into-the-basket/description/
 */

function maxNumberOfApples(weight) {
    weight.sort((a, b)=>a - b);
    let s = 0;
    for(let i = 0; i < weight.length; ++i){
        s += weight[i];
        if (s > 5000) {
            return i;
        }
    }
    return weight.length;
}
```

### Go

> 源码：[1196 How Many Apples Can You Put into the Basket.go](./1196%20How%20Many%20Apples%20Can%20You%20Put%20into%20the%20Basket.go)

```go
// @desc see:https://leetcode.com/problems/how-many-apples-can-you-put-into-the-basket/description/

func maxNumberOfApples(weight []int) int {
	sort.Ints(weight)
	s := 0
	for i, x := range weight {
		s += x
		if s > 5000 {
			return i
		}
	}
	return len(weight)
}
```

### Rust

> 源码：[1196 How Many Apples Can You Put into the Basket.rs](./1196%20How%20Many%20Apples%20Can%20You%20Put%20into%20the%20Basket.rs)

```rust
// @desc see:https://leetcode.com/problems/how-many-apples-can-you-put-into-the-basket/description/

impl Solution {
    pub fn max_number_of_apples(mut arr: Vec<i32>) -> i32 {
        arr.sort_unstable();
        let n = arr.len();
        let mut sum = 0;
        for i in 0..n {
            sum += arr[i];
            if sum > 5000 {
                return i as i32;
            }
        }
        n as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [warycat/rustgym](https://github.com/warycat/rustgym)（MIT）。
- 题目来源：[力扣中文 #1196](https://leetcode.cn/problems/how-many-apples-can-you-put-into-the-basket/description/) · [LeetCode #1196](https://leetcode.com/problems/how-many-apples-can-you-put-into-the-basket/description/)。
