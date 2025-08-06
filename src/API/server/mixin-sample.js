export default {
  async getSomeMixinRequest(endpoint) {
    return await this.api.post(endpoint, {});
  },
};
