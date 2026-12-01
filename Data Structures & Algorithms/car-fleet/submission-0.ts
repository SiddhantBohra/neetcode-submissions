class Solution {
    /**
     * @param {number} target
     * @param {number[]} position
     * @param {number[]} speed
     * @return {number}
     */
    carFleet(target: number, position: number[], speed: number[]): number {
        const fleet = [];
        const time = position.map((item, index) => [item, (target - item) / speed[index]]);
        time.sort((a, b) => b[0] - a[0]);
        for (let i = 0; i < time.length; i++) {
            if (fleet.length === 0) {
                fleet.push(time[i][1]);
            }
            if (time[i][1] <= fleet[fleet.length - 1]) {
                continue;
            } else if (time[i][1] > fleet[fleet.length - 1]) {
                fleet.push(time[i][1]);
            }
        }
        return fleet.length
    }
}
