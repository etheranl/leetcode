/**
 * @desc see:https://leetcode.com/problems/winner-of-the-linked-list-game/description/
 */

function gameResult(head) {
    let [odd, even] = [
        0,
        0
    ];
    for(; head; head = head.next.next){
        const [a, b] = [
            head.val,
            head.next.val
        ];
        odd += a < b ? 1 : 0;
        even += a > b ? 1 : 0;
    }
    if (odd > even) {
        return 'Odd';
    }
    if (odd < even) {
        return 'Even';
    }
    return 'Tie';
}
