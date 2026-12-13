# [2197. 替换数组中的非互质数 (Replace Non-Coprime Numbers in Array)](https://leetcode.cn/problems/replace-non-coprime-numbers-in-array/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`栈`、`数组`、`数学`、`最大公约数`、`数论`、`最小公倍数`
>
> [力扣中文题面](https://leetcode.cn/problems/replace-non-coprime-numbers-in-array/description/) · [LeetCode 英文题面](https://leetcode.com/problems/replace-non-coprime-numbers-in-array/description/) | 源码：[JavaScript](./2197%20Replace%20Non-Coprime%20Numbers%20in%20Array.js) · [Go](./2197%20Replace%20Non-Coprime%20Numbers%20in%20Array.go) · [Rust](./2197%20Replace%20Non-Coprime%20Numbers%20in%20Array.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code> 。请你对数组执行下述操作：</p>

<ol>
	<li>从 <code>nums</code> 中找出 <strong>任意</strong> 两个 <strong>相邻</strong> 的 <strong>非互质</strong> 数。</li>
	<li>如果不存在这样的数，<strong>终止</strong> 这一过程。</li>
	<li>否则，删除这两个数，并 <strong>替换</strong> 为它们的 <strong>最小公倍数</strong>（Least Common Multiple，LCM）。</li>
	<li>只要还能找出两个相邻的非互质数就继续 <strong>重复</strong> 这一过程。</li>
</ol>

<p>返回修改后得到的 <strong>最终</strong> 数组。可以证明的是，以 <strong>任意</strong> 顺序替换相邻的非互质数都可以得到相同的结果。</p>

<p>生成的测试用例可以保证最终数组中的值 <strong>小于或者等于</strong> <code>10<sup>8</sup></code> 。</p>

<p>两个数字 <code>x</code> 和 <code>y</code> 满足 <strong>非互质数</strong> 的条件是：<code>GCD(x, y) &gt; 1</code> ，其中 <code>GCD(x, y)</code> 是 <code>x</code> 和 <code>y</code> 的 <strong>最大公约数</strong> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1 ：</strong></p>

<pre>
<strong>输入：</strong>nums = [6,4,3,2,7,6,2]
<strong>输出：</strong>[12,7,6]
<strong>解释：</strong>
- (6, 4) 是一组非互质数，且 LCM(6, 4) = 12 。得到 nums = [<em><strong>12</strong></em>,3,2,7,6,2] 。
- (12, 3) 是一组非互质数，且 LCM(12, 3) = 12 。得到 nums = [<em><strong>12</strong></em>,2,7,6,2] 。
- (12, 2) 是一组非互质数，且 LCM(12, 2) = 12 。得到 nums = [<em><strong>12</strong></em>,7,6,2] 。
- (6, 2) 是一组非互质数，且 LCM(6, 2) = 6 。得到 nums = [12,7,<em><strong>6</strong></em>] 。
现在，nums 中不存在相邻的非互质数。
因此，修改后得到的最终数组是 [12,7,6] 。
注意，存在其他方法可以获得相同的最终数组。
</pre>

<p><strong>示例 2 ：</strong></p>

<pre>
<strong>输入：</strong>nums = [2,2,1,1,3,3,3]
<strong>输出：</strong>[2,1,1,3]
<strong>解释：</strong>
- (3, 3) 是一组非互质数，且 LCM(3, 3) = 3 。得到 nums = [2,2,1,1,<em><strong>3</strong></em>,3] 。
- (3, 3) 是一组非互质数，且 LCM(3, 3) = 3 。得到 nums = [2,2,1,1,<em><strong>3</strong></em>] 。
- (2, 2) 是一组非互质数，且 LCM(2, 2) = 2 。得到 nums = [<em><strong>2</strong></em>,1,1,3] 。
现在，nums 中不存在相邻的非互质数。 
因此，修改后得到的最终数组是 [2,1,1,3] 。 
注意，存在其他方法可以获得相同的最终数组。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>5</sup></code></li>
	<li>生成的测试用例可以保证最终数组中的值 <strong>小于或者等于</strong> <code>10<sup>8</sup></code> 。</li>
</ul>

## 解题思路（中文）

### 方法一：栈

> **思考**
>
> 相邻不互质则换成它们的 LCM，并继续与两侧合并，直到不能再合。三个数的合并与结合律无关，结果都是 LCM，因而可以只向左合。
>
> 栈顶与新来的数若不互质，就弹出并用 LCM 替换栈顶，循环直到互质或栈中不足两个。
>
> 每元素至多入出栈一次，中间 $\gcd$ 的代价为对数。

如果存在三个相邻的数 $x$, $y$, $z$ 可以进行合并，那么我们先合并 $x$ 和 $y$，再合并 $z$ 的结果，与先合并 $y$ 和 $z$，再合并 $x$ 的结果是一样的，结果均为 $\textit{LCM}(x, y, z)$。

因此，我们可以总是优先合并左侧相邻的数，再将合并后的结果与右侧相邻的数进行合并。

我们使用一个栈来模拟这个过程，遍历数组，对于每个数，我们将其入栈，然后不断检查栈顶的两个数是否互质，如果不互质，我们将这两个数出栈，然后将它们的最小公倍数入栈，直到栈顶的两个数互质，或者栈中元素小于两个。

最后栈中的元素即为最终结果。

时间复杂度 $O(n \log M)$，空间复杂度 $O(n)$。其中 $M$ 为数组中的最大值。

## Solution Explanation (English)

### Solution 1: Stack

> **Thinking**
>
> Adjacent non-coprime values are replaced by their LCM, which may merge again with either side. The LCM of three numbers does not depend on association, so we may always merge to the left.
>
> Push the next value; while the top two are not coprime, pop and replace the new top by their LCM.
>
> Each value is pushed and popped at most once, and each $\gcd$ is logarithmic.

If there exist three adjacent numbers $x$, $y$, $z$ that can be merged, then the result of first merging $x$ and $y$, then merging $z$, is the same as the result of first merging $y$ and $z$, then merging $x$. Both results are $\textit{LCM}(x, y, z)$.

Therefore, we can always prefer to merge the adjacent numbers on the left, and then merge the result with the adjacent number on the right.

We use a stack to simulate this process. We traverse the array, and for each number, we push it into the stack. Then we continuously check whether the top two numbers of the stack are coprime. If they are not coprime, we pop these two numbers out of the stack, and then push their least common multiple into the stack, until the top two numbers of the stack are coprime, or there are less than two elements in the stack.

The final elements in the stack are the final result.

The time complexity is $O(n \log M)$, and the space complexity is $O(n)$, where $M$ is the maximum value in the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["初始化空栈 stk，逐个读入元素 x 并入栈"]
    A --> B{"栈长度 ≥ 2?"}
    B -->|"否"| A
    B -->|"是"| C["取栈顶两元素 x, y，计算 g = gcd(x, y)"]
    C --> D{"g = 1（互质）?"}
    D -->|"是"| A
    D -->|"否"| E["弹出两数，将最小公倍数 x × y / g 压回栈中"]
    E --> B
    A -->|"数组遍历完成"| Z(["返回栈中最终数组 stk"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2197 Replace Non-Coprime Numbers in Array.js](./2197%20Replace%20Non-Coprime%20Numbers%20in%20Array.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/replace-non-coprime-numbers-in-array/description/
 */

/**
 * @param {number[]} nums
 * @return {number[]}
 */
function replaceNonCoprimes(nums) {
    const gcd = (a, b)=>{
        if (b === 0) {
            return a;
        }
        return gcd(b, a % b);
    };
    const stk = [];
    for (let x of nums){
        stk.push(x);
        while(stk.length > 1){
            x = stk.at(-1);
            const y = stk.at(-2);
            const g = gcd(x, y);
            if (g === 1) {
                break;
            }
            stk.pop();
            stk.pop();
            stk.push(x * y / g | 0);
        }
    }
    return stk;
}
```

### Go

> 源码：[2197 Replace Non-Coprime Numbers in Array.go](./2197%20Replace%20Non-Coprime%20Numbers%20in%20Array.go)

```go
// @desc see:https://leetcode.com/problems/replace-non-coprime-numbers-in-array/description/

func replaceNonCoprimes(nums []int) []int {
	stk := []int{}
	for _, x := range nums {
		stk = append(stk, x)
		for len(stk) > 1 {
			x = stk[len(stk)-1]
			y := stk[len(stk)-2]
			g := gcd(x, y)
			if g == 1 {
				break
			}
			stk = stk[:len(stk)-1]
			stk[len(stk)-1] = x * y / g
		}
	}
	return stk
}

func gcd(a, b int) int {
	if b == 0 {
		return a
	}
	return gcd(b, a%b)
}
```

### Rust

> 源码：[2197 Replace Non-Coprime Numbers in Array.rs](./2197%20Replace%20Non-Coprime%20Numbers%20in%20Array.rs)

```rust
// @desc see:https://leetcode.com/problems/replace-non-coprime-numbers-in-array/description/

impl Solution {
    pub fn replace_non_coprimes(nums: Vec<i32>) -> Vec<i32> {
        fn gcd(mut a: i64, mut b: i64) -> i64 {
            while b != 0 {
                let t = a % b;
                a = b;
                b = t;
            }
            a
        }

        let mut stk: Vec<i64> = Vec::new();
        for x in nums {
            stk.push(x as i64);
            while stk.len() > 1 {
                let x = *stk.last().unwrap();
                let y = stk[stk.len() - 2];
                let g = gcd(x, y);
                if g == 1 {
                    break;
                }
                stk.pop();
                let last = stk.last_mut().unwrap();
                *last = x / g * y;
            }
        }

        stk.into_iter().map(|v| v as i32).collect()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2197](https://leetcode.cn/problems/replace-non-coprime-numbers-in-array/description/) · [LeetCode #2197](https://leetcode.com/problems/replace-non-coprime-numbers-in-array/description/)。
