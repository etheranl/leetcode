# [1634. 求两个多项式链表的和 (Add Two Polynomials Represented as Linked Lists) 🔒](https://leetcode.cn/problems/add-two-polynomials-represented-as-linked-lists/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`链表`、`数学`、`双指针`
>
> [力扣中文题面](https://leetcode.cn/problems/add-two-polynomials-represented-as-linked-lists/description/) · [LeetCode 英文题面](https://leetcode.com/problems/add-two-polynomials-represented-as-linked-lists/description/) · [源码文件](./1634%20Add%20Two%20Polynomials%20Represented%20as%20Linked%20Lists.js)

## 题目描述

<p>多项式链表是一种特殊形式的链表，每个节点表示多项式的一项。</p>

<p>每个节点有三个属性：</p>

<ul>
	<li><code>coefficient</code>：该项的系数。项 <code><strong>9</strong>x<sup>4</sup></code> 的系数是 <code>9</code> 。</li>
	<li><code>power</code>：该项的指数。项 <code>9x<strong><sup>4</sup></strong></code> 的指数是 <code>4</code> 。</li>
	<li><code>next</code>：指向下一个节点的指针（引用），如果当前节点为链表的最后一个节点则为 <code>null</code> 。</li>
</ul>

<p>例如，多项式 <code>5x<sup>3</sup> + 4x - 7</code> 可以表示成如下图所示的多项式链表：</p>

<p><img alt="" src="./images/polynomial2.png" style="width: 500px; height: 91px;" /></p>

<p>多项式链表必须是标准形式的，即多项式必须<strong> 严格 </strong>按指数 <code>power</code> 的递减顺序排列（即降幂排列）。另外，系数 <code>coefficient</code> 为 <code>0</code> 的项需要省略。</p>

<p>给定两个多项式链表的头节点 <code>poly1</code> 和 <code>poly2</code>，返回它们的和的头节点。</p>

<p><strong><code>PolyNode</code> 格式：</strong></p>

<p>输入/输出格式表示为 <code>n</code> 个节点的列表，其中每个节点表示为 <code>[coefficient, power]</code> 。例如，多项式 <code>5x<sup>3</sup> + 4x - 7</code> 表示为： <code>[[5,3],[4,1],[-7,0]]</code> 。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<p><img alt="" src="./images/ex1.png" style="width: 600px; height: 322px;" /></p>

<pre>
<strong>输入：</strong>poly1 = [[1,1]], poly2 = [[1,0]]
<strong>输出：</strong>[[1,1],[1,0]]
<strong>解释：</strong>poly1 = x. poly2 = 1. 和为 x + 1.
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>poly1 = [[2,2],[4,1],[3,0]], poly2 = [[3,2],[-4,1],[-1,0]]
<strong>输出：</strong>[[5,2],[2,0]]
<strong>解释：</strong>poly1 = 2x<sup>2</sup> + 4x + 3. poly2 = 3x<sup>2</sup> - 4x - 1. 和为 5x<sup>2</sup> + 2. 注意，我们省略 "0x" 项。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>poly1 = [[1,2]], poly2 = [[-1,2]]
<strong>输出：</strong>[]
<strong>解释：</strong>和为 0。我们返回空链表。
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>0 <= n <= 10<sup>4</sup></code></li>
	<li><code>-10<sup>9</sup> <= PolyNode.coefficient <= 10<sup>9</sup></code></li>
	<li><code>PolyNode.coefficient != 0</code></li>
	<li><code>0 <= PolyNode.power <= 10<sup>9</sup></code></li>
	<li><code>PolyNode.power > PolyNode.next.power</code></li>
</ul>

## 解题思路（中文）

### 方法一：遍历链表

> **思考**
>
> 两表均按幂次严格递减，类似合并有序链表：比较当前指数，较大者直接接到结果，相等则合并系数。
>
> 系数和为零时该项消失，不能产生零结点。一侧耗尽后把另一侧剩余整段接上。
>
> 哑结点串起结果，保证头结点处理与中间结点一致。

我们可以同时遍历两个链表，根据指数大小关系，将节点添加到结果链表中。

最后，如果链表 $1$ 或链表 $2$ 还有剩余节点，将其添加到结果链表中。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为两个链表中节点数的较大值。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Both lists decrease strictly by power, so the merge is the same as merging sorted lists: take the larger power, or add coefficients when powers match.
>
> A zero sum must omit the term. When one list ends, append the other remainder.
>
> A dummy node keeps the head case identical to the middle.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入降幂多项式链表 poly1, poly2"]) --> A["建哑结点 dummy 与尾指针 cur"]
    A --> B{"比较两表当前结点幂次 power"}
    B -->|"poly1 更大"| C["接入 poly1 结点并后移 poly1"]
    B -->|"poly2 更大"| D["接入 poly2 结点并后移 poly2"]
    B -->|"幂次相等"| E["系数相加, 和非 0 则建新结点接入"]
    C --> F["任一链表耗尽后将另一链表剩余部分接在末尾"]
    D --> F
    E --> F
    F --> Z(["返回 dummy.next"])
```

## 代码实现 / Implementation

> 源码：[1634 Add Two Polynomials Represented as Linked Lists.js](./1634%20Add%20Two%20Polynomials%20Represented%20as%20Linked%20Lists.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/add-two-polynomials-represented-as-linked-lists/description/
 */

/**
 * Definition for polynomial singly-linked list.
 * function PolyNode(x=0, y=0, next=null) {
 *     this.coefficient = x;
 *     this.power = y;
 *     this.next = next;
 * }
 */

/**
 * @param {PolyNode} poly1
 * @param {PolyNode} poly2
 * @return {PolyNode}
 */
var addPoly = function (poly1, poly2) {
    const dummy = new PolyNode();
    let curr = dummy;
    while (poly1 && poly2) {
        if (poly1.power > poly2.power) {
            curr.next = poly1;
            poly1 = poly1.next;
            curr = curr.next;
        } else if (poly1.power < poly2.power) {
            curr.next = poly2;
            poly2 = poly2.next;
            curr = curr.next;
        } else {
            const c = poly1.coefficient + poly2.coefficient;
            if (c != 0) {
                curr.next = new PolyNode(c, poly1.power);
                curr = curr.next;
            }
            poly1 = poly1.next;
            poly2 = poly2.next;
        }
    }
    curr.next = poly1 || poly2;
    return dummy.next;
};
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1634](https://leetcode.cn/problems/add-two-polynomials-represented-as-linked-lists/description/) · [LeetCode #1634](https://leetcode.com/problems/add-two-polynomials-represented-as-linked-lists/description/)。
