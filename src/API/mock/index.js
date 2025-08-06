import { default as ServerAPI } from '../server';

export default class API extends ServerAPI {
  static async getSomething() {
    await this.sleep(1000);
    return super.getSomething();
  }
}
