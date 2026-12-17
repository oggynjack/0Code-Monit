const { RateLimiter } = require("limiter");
const { log } = require("../src/util");

class CodeMonitRateLimiter {
    /**
     * @param {object} config Rate limiter configuration object
     */
    constructor(config) {
        this.errorMessage = config.errorMessage;
        this.tokensPerInterval = config.tokensPerInterval;
        this.interval = config.interval;
        this.limiters = new Map(); // per-IP limiters
    }

    _getLimiter(key) {
        if (!this.limiters.has(key)) {
            this.limiters.set(key, new RateLimiter({
                tokensPerInterval: this.tokensPerInterval,
                interval: this.interval,
            }));
        }
        return this.limiters.get(key);
    }

    /**
     * Should the request be passed through
     * @param {function} callback Callback function
     * @param {number} num Number of tokens to remove
     * @param {string} clientKey Unique key (e.g. IP address)
     * @returns {Promise<boolean>}
     */
    async pass(callback, num = 1, clientKey = "global") {
        const limiter = this._getLimiter(clientKey);
        const remaining = await limiter.removeTokens(num);
        log.debug("rate-limit", `${clientKey} remaining: ${remaining}`);
        if (remaining < 0) {
            if (callback) {
                callback({
                    ok: false,
                    msg: this.errorMessage,
                });
            }
            return false;
        }
        return true;
    }

    /**
     * Remove tokens from a specific key
     * @param {number} num
     * @param {string} clientKey
     * @returns {Promise<number>}
     */
    async removeTokens(num = 1, clientKey = "global") {
        return await this._getLimiter(clientKey).removeTokens(num);
    }
}

const loginRateLimiter = new CodeMonitRateLimiter({
    tokensPerInterval: 20,
    interval: "minute",
    errorMessage: "Too frequently, try again later."
});

const apiRateLimiter = new CodeMonitRateLimiter({
    tokensPerInterval: 60,
    interval: "minute",
    errorMessage: "Too frequently, try again later."
});

const twoFaRateLimiter = new CodeMonitRateLimiter({
    tokensPerInterval: 30,
    interval: "minute",
    errorMessage: "Too frequently, try again later."
});

module.exports = {
    loginRateLimiter,
    apiRateLimiter,
    twoFaRateLimiter,
};
