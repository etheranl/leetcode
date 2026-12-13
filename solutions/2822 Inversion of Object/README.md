# [2822. 对象反转 (Inversion of Object) 🔒](https://leetcode.cn/problems/inversion-of-object/description/)

> **难度**：简单 (`Easy`) | **分类**：`JavaScript` | **标签**：`JavaScript`
>
> [力扣中文题面](https://leetcode.cn/problems/inversion-of-object/description/) · [LeetCode 英文题面](https://leetcode.com/problems/inversion-of-object/description/) | 源码：[JavaScript](./2822%20Inversion%20of%20Object.js)

## 题目描述

<p>给定一个对象 <code>obj</code>，返回一个反转的对象 <code>invertedObj</code>。</p>

<p><code>invertedObj</code> 应该以 <code>obj</code> 的键作为值，以 <code>obj</code> 的值作为键。题目保证 <code>obj</code> 中的值仅为字符串。该函数应该处理重复值，也就是说，如果在 <code>obj</code> 中有多个具有相同值的键，那么 <code>invertedObj</code> 应该将该值映射到一个包含所有相应键的数组中。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<b>输入：</b>obj = {"a": "1", "b": "2", "c": "3", "d": "4"}
<b>输出：</b>invertedObj = {"1": "a", "2": "b", "3": "c", "4": "d"}
<b>解释：</b>obj 中的键变成 invertedObj 中的值，而 obj 中的值变成 invertedObj 中的键。
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<b>输入：</b>obj = {"a": "1", "b": "2", "c": "2", "d": "4"}
<b>输出：</b>invertedObj = {"1": "a", "2": ["b", "c"], "4": "d"}
<b>解释：</b>在 obj 中有两个具有相同值的键，invertedObj 将该值映射到一个包含所有对应键的数组中。</pre>

<p><strong class="example">示例 3：</strong></p>

<pre>
<b>输入：</b>obj = ["1", "2", "3", "4"]
<b>输出：</b>invertedObj = {"1": "0", "2": "1", "3": "2", "4": "3"}
<b>解释：</b>数组也是对象，因此数组已经转换为一个对象，obj 中的键（索引）变成了 invertedObj 中的值，而 obj 中的值变成了 invertedObj 中的键。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>obj</code> 是一个有效的 JSON 对象</li>
	<li><code>typeof obj[key] === "string"</code></li>
	<li><code>2 &lt;= JSON.stringify(obj).length &lt;= 10**5</code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 键值对调时同一值可能对应多个原键。首次写入标量，再次出现则改为数组并追加，从而同时表示一对一与一对多。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Inverting key–value pairs can map one value to several original keys. Store a scalar on the first occurrence and promote it to an array when the same value appears again.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入对象 obj"]) --> A["初始化空对象 ans，遍历 Object.keys(obj)"]
    A --> B["读取当前值 val = obj[key]"]
    B --> C{"ans 中是否已有键 val?"}
    C -->|"否"| D["直接赋值 ans[val] = key"]
    C -->|"是"| E{"ans[val] 已是数组?"}
    E -->|"是"| F["将 key 追加到该数组"]
    E -->|"否"| G["转为数组 [原值, key]"]
    D --> Z(["遍历结束返回 ans"])
    F --> Z
    G --> Z
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2822 Inversion of Object.js](./2822%20Inversion%20of%20Object.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/inversion-of-object/description/
 */

function invertObject(obj) {
    const ans = {};
    for (const key of Object.keys(obj)){
        const val = own(obj, key);
        if (Object.prototype.hasOwnProperty.call(ans, val)) {
            const prev = own(ans, val);
            if (Array.isArray(prev)) {
                prev.push(key);
            } else {
                set(ans, val, [
                    prev,
                    key
                ]);
            }
        } else {
            set(ans, val, key);
        }
    }
    return ans;
}
function own(target, key) {
    return Object.getOwnPropertyDescriptor(target, key)?.value;
}
function set(target, key, value) {
    Object.defineProperty(target, key, {
        value,
        writable: true,
        enumerable: true,
        configurable: true
    });
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2822](https://leetcode.cn/problems/inversion-of-object/description/) · [LeetCode #2822](https://leetcode.com/problems/inversion-of-object/description/)。
