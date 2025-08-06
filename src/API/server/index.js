import api from '../axios';
import { apiEndpoint } from '@constants';
import MixinSample from './mixin-sample';

class API {
  static get apiDefaults() {
    return JSON.parse(JSON.stringify(API.api.defaults));
  }

  static get api() {
    return api;
  }

  static sleep(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }

  static async getSomething() {
    const data = {};
    const resp = await API.api.post(apiEndpoint.index, { data });
    return { ...resp.data.d, cardId: id };
  }
}

Object.assign(API, MixinSample);

export default API;
