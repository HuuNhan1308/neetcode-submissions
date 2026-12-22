class Solution {
    /**
     * @param {number[]} prices
     * @return {number}
     */
    maxProfit(prices: number[]): number {
        let prevBuyPoint = 0;
        let profit = 0;
        let profitBuyPoint = 0;
        for (let i = 1; i < prices.length; ++i) {
            const isAbleToSell = prices[i] > prices[prevBuyPoint];

            if (isAbleToSell && prices[i] - prices[profitBuyPoint] > profit) {
                profit = prices[i] - prices[profitBuyPoint];
            }

            if (isAbleToSell && prices[i] - prices[prevBuyPoint] > profit) {
                profit = prices[i] - prices[prevBuyPoint];
                profitBuyPoint = prevBuyPoint;
            }

            prevBuyPoint = prices[i] < prices[prevBuyPoint] ? i : prevBuyPoint;
        }

        return profit;
    }
}
