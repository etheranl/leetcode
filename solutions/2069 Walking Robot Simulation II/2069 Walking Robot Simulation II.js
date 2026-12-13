/**
 * @desc see:https://leetcode.com/problems/walking-robot-simulation-ii/description/
 */

/**
 * @param {number} width
 * @param {number} height
 */
class Robot {
    mx;
    my;
    p;
    cur;
    moved;
    constructor(width, height){
        this.mx = width - 1;
        this.my = height - 1;
        this.p = 2 * this.mx + 2 * this.my;
        this.cur = 0;
        this.moved = false;
    }
    step(num) {
        this.moved = true;
        this.cur = (this.cur + num) % this.p;
    }
    getPos() {
        const d = this.cur;
        const mx = this.mx, my = this.my;
        if (0 <= d && d <= mx) {
            return [
                d,
                0
            ];
        }
        if (mx < d && d <= mx + my) {
            return [
                mx,
                d - mx
            ];
        }
        if (mx + my < d && d <= 2 * mx + my) {
            return [
                mx - (d - (mx + my)),
                my
            ];
        }
        return [
            0,
            my - (d - (2 * mx + my))
        ];
    }
    getDir() {
        const d = this.cur;
        const mx = this.mx, my = this.my;
        if (!this.moved) {
            return 'East';
        }
        if (1 <= d && d <= mx) {
            return 'East';
        } else if (mx < d && d <= mx + my) {
            return 'North';
        } else if (mx + my < d && d <= 2 * mx + my) {
            return 'West';
        }
        return 'South';
    }
}
