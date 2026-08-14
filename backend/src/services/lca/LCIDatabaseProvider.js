export default class LCIDatabaseProvider {
  constructor(name, version) {
    this.name = name;
    this.version = version;
  }

  async searchProcesses(query) {
    throw new Error('searchProcesses must be implemented by subclasses.');
  }

  async getProcess(id) {
    throw new Error('getProcess must be implemented by subclasses.');
  }
}
