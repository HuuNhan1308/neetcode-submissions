class Solution {
    /**
     * @param {number[]} prices
     * @return {number}
     */
    maxProfit(prices: number[]): number {
        let maxProfit = 0;

        let l = 0;
        let r = 1;
        let minBuy = prices[0];
        while (r < prices.length) {
            minBuy = Math.min(minBuy, prices[r]);

            const profit = prices[r] - minBuy;
            if (profit > maxProfit) {
                maxProfit = profit;
            }

            ++r;
        }

        return maxProfit
    }
}
