# [2007. 从双倍数组中还原原数组 (Find Original Array From Doubled Array)](https://leetcode.cn/problems/find-original-array-from-doubled-array/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`哈希表`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/find-original-array-from-doubled-array/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-original-array-from-doubled-array/description/) | 源码：[JavaScript](./2007%20Find%20Original%20Array%20From%20Doubled%20Array.js) · [Go](./2007%20Find%20Original%20Array%20From%20Doubled%20Array.go) · [Rust](./2007%20Find%20Original%20Array%20From%20Doubled%20Array.rs)

## 题目描述

<p>一个整数数组&nbsp;<code>original</code>&nbsp;可以转变成一个 <strong>双倍</strong>&nbsp;数组&nbsp;<code>changed</code>&nbsp;，转变方式为将 <code>original</code>&nbsp;中每个元素 <strong>值乘以 2 </strong>加入数组中，然后将所有元素 <strong>随机打乱</strong>&nbsp;。</p>

<p>给你一个数组&nbsp;<code>changed</code>&nbsp;，如果&nbsp;<code>change</code>&nbsp;是&nbsp;<strong>双倍</strong>&nbsp;数组，那么请你返回&nbsp;<code>original</code>数组，否则请返回空数组。<code>original</code>&nbsp;的元素可以以&nbsp;<strong>任意</strong>&nbsp;顺序返回。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><b>输入：</b>changed = [1,3,4,2,6,8]
<b>输出：</b>[1,3,4]
<b>解释：</b>一个可能的 original 数组为 [1,3,4] :
- 将 1 乘以 2 ，得到 1 * 2 = 2 。
- 将 3 乘以 2 ，得到 3 * 2 = 6 。
- 将 4 乘以 2 ，得到 4 * 2 = 8 。
其他可能的原数组方案为 [4,3,1] 或者 [3,1,4] 。
</pre>

<p><strong>示例 2：</strong></p>

<pre><b>输入：</b>changed = [6,3,0,1]
<b>输出：</b>[]
<b>解释：</b>changed 不是一个双倍数组。
</pre>

<p><strong>示例 3：</strong></p>

<pre><b>输入：</b>changed = [1]
<b>输出：</b>[]
<b>解释：</b>changed 不是一个双倍数组。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= changed.length &lt;= 10<sup>5</sup></code></li>
	<li><code>0 &lt;= changed[i] &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：排序

> **思考**
>
> $n \le 10^5$，不能对每个元素再线性查找其两倍。若 `changed` 可由某数组翻倍得到，则其中最小者必属于原数组：更小的「一半」不存在。
>
> 排序后从小到大消费：每次把 $x$ 配给尚存的 $2x$。计数器记录剩余次数，已配对的 $x$ 跳过。
>
> 若某次 $2x$ 不足，则无法还原。零与重复值由计数器一并处理。

我们注意到，如果数组 `changed` 是一个双倍数组，那么数组 `changed` 中最小的元素也一定是原数组中的元素，因此，我们可以先对数组 `changed` 进行排序，然后以第一个元素作为起点，从小到大遍历数组 `changed`。

我们使用一个哈希表或数组 $\textit{cnt}$ 来统计数组 `changed` 中每个元素的出现次数。对于数组 `changed` 中的每个元素 $x$，我们首先检查 $x$ 是否存在于 $\textit{cnt}$ 中。如果不存在，我们直接跳过这个元素。否则，我们将 $\textit{cnt}[x]$ 减一，并检查 $x \times 2$ 是否存在于 $\textit{cnt}$ 中。如果不存在，我们直接返回一个空数组。否则，我们将 $\textit{cnt}[x \times 2]$ 减一，并将 $x$ 加入答案数组中。

遍历结束后，返回答案数组即可。

时间复杂度 $O(n \log n)$，空间复杂度 $O(n)$。其中 $n$ 为数组 $\textit{changed}$ 的长度。

## Solution Explanation (English)

### Solution 1: Sorting

> **Thinking**
>
> With $n \le 10^5$ we cannot search for each double linearly. If `changed` is a doubled array, its minimum must belong to the original: no smaller half exists.
>
> After sorting, consume from small to large, matching each $x$ to a remaining $2x$. A counter tracks leftovers and skips already used $x$.
>
> If $2x$ is missing, reconstruction fails. Zeros and duplicates are handled by the same counts.

We notice that if the array `changed` is a double array, then the smallest element in the array `changed` must also be an element in the original array. Therefore, we can first sort the array `changed`, and then start from the first element to traverse the array `changed` in ascending order.

We use a hash table or array $\textit{cnt}$ to count the occurrence of each element in the array `changed`. For each element $x$ in the array `changed`, we first check whether $x$ exists in $\textit{cnt}$. If it does not exist, we skip this element. Otherwise, we subtract one from $\textit{cnt}[x]$, and check whether $x \times 2$ exists in $\textit{cnt}$. If it does not exist, we return an empty array directly. Otherwise, we subtract one from $\textit{cnt}[x \times 2]$, and add $x$ to the answer array.

After the traversal, we return the answer array.

The time complexity is $O(n \log n)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{changed}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 changed"]) --> A["升序排序 changed 并统计每个元素的频次 cnt"]
    A --> B["从小到大遍历每个元素 x"]
    B --> C{"cnt[x] == 0（已被前面元素消耗）?"}
    C -->|"是"| B
    C -->|"否"| D["消耗一个 x（cnt[x] 减 1），检查 2x 的余量 cnt[2x]"]
    D --> E{"cnt[2x] ≥ 1?"}
    E -->|"否"| F(["无法配对还原，返回空数组 []"])
    E -->|"是"| G["消耗 cnt[2x] 减 1，将 x 加入原数组 ans"]
    G --> B
    B -->|"遍历结束"| Z(["返回还原后的原数组 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2007 Find Original Array From Doubled Array.js](./2007%20Find%20Original%20Array%20From%20Doubled%20Array.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-original-array-from-doubled-array/description/
 */

/**
 * @param {number[]} changed
 * @return {number[]}
 */
function findOriginalArray(changed) {
    changed.sort((a, b)=>a - b);
    const cnt = Array(changed.at(-1) + 1).fill(0);
    for (const x of changed){
        ++cnt[x];
    }
    const ans = [];
    for (const x of changed){
        if (cnt[x] === 0) {
            continue;
        }
        cnt[x]--;
        const y = x << 1;
        if (y >= cnt.length || cnt[y] <= 0) {
            return [];
        }
        cnt[y]--;
        ans.push(x);
    }
    return ans;
}
```

### Go

> 源码：[2007 Find Original Array From Doubled Array.go](./2007%20Find%20Original%20Array%20From%20Doubled%20Array.go)

```go
// @desc see:https://leetcode.com/problems/find-original-array-from-doubled-array/description/

func findOriginalArray(changed []int) (ans []int) {
	sort.Ints(changed)
	cnt := make([]int, changed[len(changed)-1]+1)
	for _, x := range changed {
		cnt[x]++
	}
	for _, x := range changed {
		if cnt[x] == 0 {
			continue
		}
		cnt[x]--
		y := x << 1
		if y >= len(cnt) || cnt[y] <= 0 {
			return []int{}
		}
		cnt[y]--
		ans = append(ans, x)
	}
	return
}
```

### Rust

> 源码：[2007 Find Original Array From Doubled Array.rs](./2007%20Find%20Original%20Array%20From%20Doubled%20Array.rs)

```rust
// @desc see:https://leetcode.com/problems/find-original-array-from-doubled-array/description/

use std::collections::HashMap;
use std::collections::hash_map::Entry;

impl Solution {
    fn insert(values: &mut HashMap<i32, u32>, value: i32) {
        values.entry(value).and_modify(|count| *count += 1).or_insert(1);
    }

    fn remove(values: &mut HashMap<i32, u32>, value: i32) -> bool {
        if let Entry::Occupied(entry) = values.entry(value) {
            if *entry.get() == 1 {
                entry.remove();
            } else {
                *entry.into_mut() -= 1;
            }

            true
        } else {
            false
        }
    }

    pub fn find_original_array(changed: Vec<i32>) -> Vec<i32> {
        let mut changed = changed;

        changed.sort_unstable();

        let mut values = HashMap::<i32, u32>::new();

        for &value in &changed {
            Self::insert(&mut values, value);
        }

        let mut retained = 0;
        let mut i = 0;

        while let Some(&x) = changed.get(i) {
            i += 1;

            if Self::remove(&mut values, x) {
                if Self::remove(&mut values, x * 2) {
                    changed[retained] = x;
                    retained += 1;
                } else {
                    retained = 0;

                    break;
                }
            }
        }

        changed.truncate(retained);

        changed
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #2007](https://leetcode.cn/problems/find-original-array-from-doubled-array/description/) · [LeetCode #2007](https://leetcode.com/problems/find-original-array-from-doubled-array/description/)。
